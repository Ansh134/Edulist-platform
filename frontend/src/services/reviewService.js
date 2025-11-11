import api from './api';

export const reviewService = {
  // Create review
  createReview: (reviewData) => {
    return api.post('/reviews', reviewData);
  },

  // Get reviews for institute
  getInstituteReviews: (instituteId) => {
    return api.get(`/reviews/institute/${instituteId}`).then(response => response.data);
  },

  // Flag review
  flagReview: (reviewId, reason) => {
    return api.patch(`/reviews/${reviewId}/flag`, { reason });
  }
};