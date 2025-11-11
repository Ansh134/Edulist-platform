const express = require('express');
const Enquiry = require('../models/Enquiry');
const Institute = require('../models/Institute');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Create enquiry
router.post('/', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('message').notEmpty().withMessage('Message is required'),
  body('institute').notEmpty().withMessage('Institute is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, message, institute, courseInterest } = req.body;

    // Check if institute exists
    const instituteExists = await Institute.findById(institute);
    if (!instituteExists) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      message,
      institute,
      courseInterest
    });

    res.status(201).json(enquiry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;