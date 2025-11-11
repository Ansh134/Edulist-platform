// src/services/dashboardService.js
import { institutesData } from '../data/institutesData';

// Mock user data storage (in real app, this would be API calls)
const userData = {
  dashboardStats: {
    savedInstitutes: 12,
    reviewsWritten: 8,
    enquiriesSent: 15,
    institutesVisited: 25,
    comparisonsMade: 6
  },
  recentSearches: [
    { term: 'Engineering Colleges in Bangalore', time: '2 hours ago' },
    { term: 'Medical Colleges with Hostel', time: '1 day ago' },
    { term: 'Top CBSE Schools Delhi', time: '2 days ago' },
    { term: 'MBA Colleges Placement 2024', time: '3 days ago' }
  ],
  savedInstitutes: [1, 3, 5, 7] // institute IDs
};

// Simulated API service functions
export const getDashboardStats = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  return userData.dashboardStats;
};

export const getRecentActivity = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  const activities = [
    {
      id: 1,
      type: 'review',
      title: 'You reviewed Delhi Public School',
      description: 'Rated 4.5 stars and wrote a detailed review about campus facilities',
      time: '2 hours ago',
      icon: '⭐',
      color: '#f59e0b',
      metadata: {
        rating: '4.5/5',
        institute: 'Delhi Public School'
      }
    },
    {
      id: 2,
      type: 'enquiry',
      title: 'Enquiry sent to IIT Bombay',
      description: 'Asked about B.Tech Computer Science admission process and deadlines',
      time: '1 day ago',
      icon: '📧',
      color: '#3b82f6',
      metadata: {
        course: 'B.Tech CS',
        status: 'Pending'
      }
    },
    {
      id: 3,
      type: 'saved',
      title: 'Institute saved to favorites',
      description: 'Added Christ University to your saved institutes',
      time: '2 days ago',
      icon: '❤️',
      color: '#ef4444',
      metadata: {
        action: 'Saved',
        category: 'University'
      }
    },
    {
      id: 4,
      type: 'comparison',
      title: 'Compared engineering colleges',
      description: 'Compared 3 institutes based on fees and placement',
      time: '3 days ago',
      icon: '⚖️',
      color: '#8b5cf6',
      metadata: {
        compared: '3 institutes',
        criteria: 'Fees, Placement'
      }
    }
  ];
  
  return activities;
};

export const getSavedInstitutes = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 700));
  
  // Filter institutes based on saved IDs
  const saved = institutesData.filter(institute => 
    userData.savedInstitutes.includes(institute.id)
  );
  
  return saved.map(institute => ({
    ...institute,
    tags: ['Engineering', 'Top Rated', 'Good Placement'].slice(0, Math.floor(Math.random() * 2) + 1)
  }));
};

export const getRecentSearches = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return userData.recentSearches;
};

export const clearSearchHistory = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  userData.recentSearches = [];
  return { success: true, message: 'Search history cleared successfully' };
};

export const logUserActivity = async (userId, activityType, metadata = {}) => {
  // In a real app, this would send data to your analytics service
  console.log('User Activity:', { userId, activityType, metadata, timestamp: new Date().toISOString() });
};

// New function to handle quick action navigation
export const handleQuickAction = (actionType, navigate) => {
  const actions = {
    search_institutes: () => navigate('/search'),
    view_reviews: () => navigate('/user/reviews'),
    view_enquiries: () => navigate('/user/enquiries'),
    view_favorites: () => navigate('/user/favorites'),
    compare_institutes: () => navigate('/compare'),
    profile_settings: () => navigate('/user/profile')
  };
  
  if (actions[actionType]) {
    actions[actionType]();
  } else {
    console.warn(`No navigation defined for action: ${actionType}`);
  }
};