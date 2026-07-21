return {
  json: {
    success: false,
    message: 'Message did not pass quality review',
    quality_score: $input.first().json.review.quality_score,
    issues: $input.first().json.review.issues
  }
};
