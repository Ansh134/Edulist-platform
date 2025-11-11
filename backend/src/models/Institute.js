const mongoose = require('mongoose');

const instituteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['school', 'college', 'university', 'coaching', 'preschool', 'other'],
    required: true
  },
  affiliation: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    required: true
  },
  address: {
    street: String,
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: String,
    country: {
      type: String,
      default: 'India'
    },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  contact: {
    phone: String,
    email: String,
    website: String
  },
  facilities: [String],
  courses: [{
    name: String,
    duration: String,
    fees: Number,
    description: String
  }],
  media: {
    images: [String],
    videos: [String]
  },
  feesRange: {
    min: Number,
    max: Number
  },
  establishedYear: Number,
  verified: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Institute', instituteSchema);