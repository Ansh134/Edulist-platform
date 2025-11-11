const Institute = require('../models/Institute');

// Get all institutes with filtering - ONLY SHOW VERIFIED INSTITUTES
const getInstitutes = async (req, res) => {
  try {
    const { page = 1, limit = 12, search, category, city, minRating, sortBy = 'createdAt' } = req.query;

    // Only show verified and active institutes to regular users
    let filter = { isActive: true, verified: true };
    
    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { 'address.city': { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category && category !== 'all') {
      filter.category = category;
    }

    // City filter
    if (city) {
      filter['address.city'] = { $regex: city, $options: 'i' };
    }

    // Rating filter
    if (minRating) {
      filter['rating.average'] = { $gte: parseFloat(minRating) };
    }

    const institutes = await Institute.find(filter)
      .sort(sortBy === 'rating' ? { 'rating.average': -1 } : { [sortBy]: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'name email phone');

    const total = await Institute.countDocuments(filter);

    res.json({
      success: true,
      count: institutes.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: institutes
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get single institute - Only if verified
const getInstitute = async (req, res) => {
  try {
    const institute = await Institute.findOne({
      _id: req.params.id,
      verified: true,
      isActive: true
    }).populate('user', 'name email phone');

    if (!institute) {
      return res.status(404).json({
        success: false,
        message: 'Institute not found or not verified'
      });
    }

    res.json({
      success: true,
      data: {
        institute,
        reviews: [] // Will implement reviews later
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Create institute (for registered institute users)
const createInstitute = async (req, res) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;
    // New institutes start as unverified
    req.body.verified = false;

    const institute = await Institute.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Institute created successfully and submitted for verification',
      data: institute
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update institute
const updateInstitute = async (req, res) => {
  try {
    let institute = await Institute.findById(req.params.id);

    if (!institute) {
      return res.status(404).json({
        success: false,
        message: 'Institute not found'
      });
    }

    // Check if user owns the institute or is admin
    if (institute.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this institute'
      });
    }

    institute = await Institute.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: institute
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getInstitutes,
  getInstitute,
  createInstitute,
  updateInstitute
};