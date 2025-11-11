const User = require('../models/User');
const Institute = require('../models/Institute');
const Review = require('../models/Review');

// Get dashboard stats
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalInstitutes = await Institute.countDocuments();
    const totalReviews = await Review.countDocuments();
    const pendingVerifications = await Institute.countDocuments({ verified: false });
    const activeUsers = await User.countDocuments({ isActive: true });

    // Recent activities
    const recentInstitutes = await Institute.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name email');

    const recentReviews = await Review.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name')
      .populate('institute', 'name');

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalInstitutes,
          totalReviews,
          pendingVerifications,
          activeUsers
        },
        recentInstitutes,
        recentReviews
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get pending institutes for verification
const getPendingInstitutes = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const institutes = await Institute.find({ verified: false })
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Institute.countDocuments({ verified: false });

    res.json({
      success: true,
      data: institutes,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Approve/Reject institute
const verifyInstitute = async (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // 'approve' or 'reject'

    const institute = await Institute.findById(id);
    if (!institute) {
      return res.status(404).json({
        success: false,
        message: 'Institute not found'
      });
    }

    if (action === 'approve') {
      institute.verified = true;
      await institute.save();
      
      return res.json({
        success: true,
        message: 'Institute approved successfully'
      });
    } else if (action === 'reject') {
      await Institute.findByIdAndDelete(id);
      return res.json({
        success: true,
        message: 'Institute rejected and removed'
      });
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid action'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all institutes with filters
const getAllInstitutes = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;

    let filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { 'address.city': { $regex: search, $options: 'i' } }
      ];
    }

    if (status === 'verified') {
      filter.verified = true;
    } else if (status === 'pending') {
      filter.verified = false;
    }

    const institutes = await Institute.find(filter)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Institute.countDocuments(filter);

    res.json({
      success: true,
      data: institutes,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, role, search } = req.query;

    let filter = {};
    
    if (role && role !== 'all') {
      filter.role = role;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      data: users,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all reviews for moderation
const getAllReviews = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    let filter = {};
    
    if (status === 'pending') {
      filter.approved = false;
    } else if (status === 'approved') {
      filter.approved = true;
    }

    const reviews = await Review.find(filter)
      .populate('user', 'name email')
      .populate('institute', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Review.countDocuments(filter);

    res.json({
      success: true,
      data: reviews,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Moderate review
const moderateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // 'approve' or 'reject'

    if (action === 'approve') {
      await Review.findByIdAndUpdate(id, { approved: true });
      return res.json({
        success: true,
        message: 'Review approved successfully'
      });
    } else if (action === 'reject') {
      await Review.findByIdAndDelete(id);
      return res.json({
        success: true,
        message: 'Review rejected and removed'
      });
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid action'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update user status
const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { isActive },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getDashboardStats,
  getPendingInstitutes,
  verifyInstitute,
  getAllInstitutes,
  getAllUsers,
  getAllReviews,
  moderateReview,
  updateUserStatus
};