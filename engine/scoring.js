(() => {
  const PASS_SCORE = 50;
  const CHAPTER_PASS_SCORE = 70;

  function getStars(score) {
    if (score >= 100) return 3;
    if (score >= 70) return 2;
    if (score >= 50) return 1;
    return 0;
  }

  function calculateLevelScore(correctAnswers, totalAnswers, practicePassed) {
    if (totalAnswers <= 0) return practicePassed ? 40 : 0;
    return Math.round((correctAnswers / totalAnswers) * 60 + (practicePassed ? 40 : 0));
  }

  function calculateAssessmentScore(correctAnswers, totalAnswers) {
    if (totalAnswers <= 0) return 0;
    return Math.round((correctAnswers / totalAnswers) * 100);
  }

  function calculateRatingScore(bestScores) {
    return bestScores.reduce((total, score) => total + (score || 0), 0);
  }

  function calculateXpReward(previousBest, score) {
    if (previousBest === null) return Math.max(1, score);
    return score > previousBest ? score - previousBest : 1;
  }

  function getUnlockedBadges(topic, courseState) {
    const totalStars = calculateTotalStars(courseState.bestScores);
    const perfectLevels = courseState.bestScores.filter((score) => score === 100).length;
    const profile = {
      passedLevels: courseState.passedLevels.length,
      totalStars,
      perfectLevels,
      chapterPassed: courseState.chapterPassed,
    };

    return topic.badges.filter((badge) =>
      Object.entries(badge.requirements).every(([requirement, threshold]) =>
        requirement === "chapterPassed" ? profile.chapterPassed === threshold : profile[requirement] >= threshold,
      ),
    );
  }

  function calculateTotalStars(bestScores) {
    return bestScores.reduce((total, score) => total + getStars(score || 0), 0);
  }

  window.ArcadeScoring = {
    PASS_SCORE,
    CHAPTER_PASS_SCORE,
    getStars,
    calculateLevelScore,
    calculateAssessmentScore,
    calculateRatingScore,
    calculateXpReward,
    calculateTotalStars,
    getUnlockedBadges,
  };
})();
