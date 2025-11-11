const Enquiry = require('../models/Enquiry');

// Create enquiry
const createEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.create({
      ...req.body,
      institute: req.body.instituteId
    });

    res.status(201).json({
      success: true,
      data: enquiry
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get enquiries for institute
const getInstituteEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({ institute: req.params.id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: enquiries
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createEnquiry,
  getInstituteEnquiries
};