const Review = require('../models/Review');
const Institute = require('../models/Institute');

// Create review
const createReview = async (req, res) => {
  try {
    const { instituteId, rating, reviewText } = req.body;

    // Check if user already reviewed this institute
    const existingReview = await Review.findOne({
      user: req.user.id,
      institute: instituteId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this institute'
      });
    }

    const review = await Review.create({
      user: req.user.id,
      institute: instituteId,
      rating,
      reviewText
    });

    // Update institute rating
    const institute = await Institute.findById(instituteId);
    await institute.updateRating();

    res.status(201).json({
      success: true,
      data: review
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get reviews for institute
const getInstituteReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ institute: req.params.id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: reviews
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createReview,
  getInstituteReviews
};