const express = require('express');
const User = require('../models/User');
const Institute = require('../models/Institute');
const Review = require('../models/Review');
const Enquiry = require('../models/Enquiry');
const { protect, restrictTo } = require('./auth');

const router = express.Router();

// All admin routes are protected and restricted to admin role
router.use(protect);
router.use(restrictTo('admin'));

// Get dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalInstitutes = await Institute.countDocuments();
    const pendingInstitutes = await Institute.countDocuments({ status: 'pending' });
    const totalReviews = await Review.countDocuments();
    const pendingReviews = await Review.countDocuments({ approvalStatus: 'pending' });
    const totalEnquiries = await Enquiry.countDocuments();

    // Recent activities
    const recentInstitutes = await Institute.find().sort({ createdAt: -1 }).limit(5);
    const recentReviews = await Review.find().populate('user', 'name').populate('institute', 'name').sort({ createdAt: -1 }).limit(5);

    res.json({
      stats: {
        totalUsers,
        totalInstitutes,
        pendingInstitutes,
        totalReviews,
        pendingReviews,
        totalEnquiries
      },
      recentInstitutes,
      recentReviews
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Manage institutes
router.get('/institutes', async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let filter = {};
    if (status) filter.status = status;

    const institutes = await Institute.find(filter)
      .populate('user', 'name email phone')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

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

// Approve/reject institute
router.patch('/institutes/:id/status', async (req, res) => {
  try {
    const { status, reason } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const institute = await Institute.findByIdAndUpdate(
      req.params.id,
      { 
        status,
        verified: status === 'approved',
        ...(status === 'approved' && { verified: true })
      },
      { new: true }
    ).populate('user', 'name email phone');

    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    res.json(institute);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Manage reviews
router.get('/reviews', async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let filter = {};
    if (status) filter.approvalStatus = status;

    const reviews = await Review.find(filter)
      .populate('user', 'name email')
      .populate('institute', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Review.countDocuments(filter);

    res.json({
      reviews,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Approve/reject review
router.patch('/reviews/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: status },
      { new: true }
    ).populate('user', 'name email').populate('institute', 'name');

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Manage users
router.get('/users', async (req, res) => {
  try {
    const { role, page = 1, limit = 10 } = req.query;
    let filter = {};
    if (role) filter.role = role;

    const users = await User.find(filter)
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(filter);

    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Toggle user active status
router.patch('/users/:id/status', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: req.body.isActive },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;