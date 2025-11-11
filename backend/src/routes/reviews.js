const express = require('express');
const Review = require('../models/Review');
const Institute = require('../models/Institute');
const { protect } = require('./auth');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Create review
router.post('/', protect, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('reviewText').notEmpty().withMessage('Review text is required'),
  body('institute').notEmpty().withMessage('Institute is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { rating, reviewText, institute } = req.body;

    // Check if institute exists
    const instituteExists = await Institute.findById(institute);
    if (!instituteExists) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    // Check if user already reviewed this institute
    const existingReview = await Review.findOne({
      user: req.user._id,
      institute
    });

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this institute' });
    }

    const review = await Review.create({
      rating,
      reviewText,
      institute,
      user: req.user._id
    });

    await review.populate('user', 'name avatar');
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get reviews for institute
router.get('/institute/:instituteId', async (req, res) => {
  try {
    const reviews = await Review.find({ 
      institute: req.params.instituteId,
      approvalStatus: 'approved'
    }).populate('user', 'name avatar').sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Flag review
router.patch('/:id/flag', protect, [
  body('reason').notEmpty().withMessage('Flag reason is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    review.isFlagged = true;
    review.flagReason = req.body.reason;
    await review.save();

    res.json({ message: 'Review flagged successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;