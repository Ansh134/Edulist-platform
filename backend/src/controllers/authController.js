const User = require('../models/User');
const Institute = require('../models/Institute');
const { generateToken } = require('../utils/generateToken');

// Register user
const register = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    const user = await User.create({ name, email, phone, password, role });

    // Create institute profile if role is institute
    let institute = null;
    if (role === 'institute') {
      institute = await Institute.create({
        name: name,
        contact: { email, phone },
        user: user._id
      });
    }

    const token = generateToken(user._id);
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar
      },
      institute: institute ? {
        id: institute._id,
        name: institute.name,
        verified: institute.verified
      } : null
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    
    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user._id);
      
      // Get institute details if user is an institute
      let institute = null;
      if (user.role === 'institute') {
        institute = await Institute.findOne({ user: user._id });
      }

      res.json({
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          avatar: user.avatar
        },
        institute: institute ? {
          id: institute._id,
          name: institute.name,
          verified: institute.verified
        } : null
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get current user
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    let institute = null;
    if (user.role === 'institute') {
      institute = await Institute.findOne({ user: user._id });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar
      },
      institute: institute ? {
        id: institute._id,
        name: institute.name,
        verified: institute.verified
      } : null
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { register, login, getMe };