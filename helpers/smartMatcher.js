const LEVEL_KEYWORDS = {
  Beginner: ['beginner', 'dasar', 'pemula', 'fundamental', 'ramah pemula', 'dari dasar'],
  Intermediate: ['intermediate', 'menengah', 'full stack', 'immersive', 'bootcamp', 'siap kerja'],
  Advanced: ['advanced', 'lanjutan', 'expert', 'architecture', 'microservices', 'scaling']
};

/**
 * Pure JavaScript scoring engine for Smart Learning Matcher (no external AI API).
 * @param {Array} courses - Array of Course instances with Partner & Category included
 * @param {Object} criteria - { interest, categoryId, level }
 * @returns {Array} Ranked courses with matchScore (0-100) and matchReasons
 */
function matchCourses(courses, { interest = '', categoryId = '', level = '' }) {
  const cleanInterest = interest.trim().toLowerCase();
  const tokens = cleanInterest
    .split(/[\s,;/]+/)
    .filter((t) => t.length >= 2);

  const results = courses.map((course) => {
    let score = 0;
    const reasons = [];

    const courseName = (course.name || '').toLowerCase();
    const courseDesc = (course.description || '').toLowerCase();
    const partnerName = (course.Partner ? course.Partner.name : '').toLowerCase();
    const categoryName = course.Category ? course.Category.name : '';

    // 1. Program / Minat Belajar (maksimal 50 poin)
    if (tokens.length > 0) {
      let matchedTokens = 0;
      tokens.forEach((token) => {
        if (courseName.includes(token)) {
          score += 25;
          matchedTokens++;
        } else if (courseDesc.includes(token) || partnerName.includes(token)) {
          score += 15;
          matchedTokens++;
        }
      });
      if (score > 50) score = 50;
      if (matchedTokens > 0) {
        reasons.push('Sesuai minat program');
      }
    } else {
      // Jika tidak mengisi minat, beri skor dasar netral
      score += 20;
    }

    // 2. Metode Pembelajaran Online / Offline (30 poin)
    if (categoryId && String(course.CategoryId) === String(categoryId)) {
      score += 30;
      reasons.push(`Metode ${categoryName} cocok`);
    } else if (!categoryId) {
      score += 15;
    }

    // 3. Tingkat Kemampuan Beginner / Intermediate / Advanced (20 poin)
    if (level && LEVEL_KEYWORDS[level]) {
      const keywords = LEVEL_KEYWORDS[level];
      const textToCheck = `${courseName} ${courseDesc}`;
      const isLevelMatch = keywords.some((kw) => textToCheck.includes(kw));
      if (isLevelMatch) {
        score += 20;
        reasons.push(`Cocok untuk level ${level}`);
      }
    } else if (!level) {
      score += 10;
    }

    const finalScore = Math.min(100, score);

    return {
      course,
      matchScore: finalScore,
      matchReasons: reasons
    };
  });

  return results
    .filter((item) => item.matchScore > 20)
    .sort((a, b) => b.matchScore - a.matchScore);
}

module.exports = { matchCourses };
