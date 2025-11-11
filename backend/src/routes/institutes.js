const express = require('express');
const Institute = require('../models/Institute');
const Review = require('../models/Review');
const Enquiry = require('../models/Enquiry');
const { protect, restrictTo } = require('./auth');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Get all institutes (public)
router.get('/', async (req, res) => {
  try {
    const {
      search,
      category,
      city,
      state,
      minRating,
      maxFees,
      facilities,
      page = 1,
      limit = 10
    } = req.query;

    let filter = { status: 'approved', verified: true };

    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'address.city': { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category) filter.category = category;
    if (city) filter['address.city'] = { $regex: city, $options: 'i' };
    if (state) filter['address.state'] = { $regex: state, $options: 'i' };
    if (minRating) filter['rating.average'] = { $gte: parseFloat(minRating) };
    if (maxFees) filter['feesRange.max'] = { $lte: parseFloat(maxFees) };
    if (facilities) {
      const facilityArray = facilities.split(',');
      filter.facilities = { $in: facilityArray };
    }

    const institutes = await Institute.find(filter)
      .populate('user', 'name email phone')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ 'rating.average': -1, createdAt: -1 });

    const total = await Institute.countDocuments(filter);

    res.json({
      institutes,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single institute (public)
router.get('/:id', async (req, res) => {
  try {
    const institute = await Institute.findById(req.params.id)
      .populate('user', 'name email phone');
    
    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    // Get reviews
    const reviews = await Review.find({ 
      institute: req.params.id, 
      approvalStatus: 'approved' 
    }).populate('user', 'name avatar').sort({ createdAt: -1 });

    res.json({ institute, reviews });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update institute (institute admin only)
router.put('/:id', protect, restrictTo('institute', 'admin'), [
  body('name').notEmpty().withMessage('Name is required'),
  body('description').notEmpty().withMessage('Description is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const institute = await Institute.findById(req.params.id);
    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    // Check if user owns this institute or is admin
    if (req.user.role === 'institute' && institute.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to update this institute' });
    }

    const updatedInstitute = await Institute.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'name email phone');

    res.json(updatedInstitute);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get institute enquiries
router.get('/:id/enquiries', protect, restrictTo('institute', 'admin'), async (req, res) => {
  try {
    const institute = await Institute.findById(req.params.id);
    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    // Check if user owns this institute or is admin
    if (req.user.role === 'institute' && institute.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const enquiries = await Enquiry.find({ institute: req.params.id })
      .sort({ createdAt: -1 });

    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;