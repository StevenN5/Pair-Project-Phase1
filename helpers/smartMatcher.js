function matchCourses(courses, { interest = '', categoryId = '' }) {
  const cleanInterest = interest.trim().toLowerCase();
  const tokens = cleanInterest
    .split(/[\s,;/]+/)
    .filter((t) => t.length >= 2);

  const results = courses.map((course) => {
    let rawScore = 0;
    let maxScore = 0;
    const reasons = [];

    const courseName = (course.name || '').toLowerCase();
    const courseDesc = (course.description || '').toLowerCase();
    const partnerName = (course.Partner ? course.Partner.name : '').toLowerCase();
    const categoryName = course.Category ? course.Category.name : '';

    if (tokens.length > 0) {
      maxScore += 70;
      let keywordScore = 0;
      let matchedCount = 0;

      tokens.forEach((token) => {
        const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const wordRegex = new RegExp(`\\b${escaped}\\b`, 'i');

        if (wordRegex.test(courseName)) {
          keywordScore += 50;
          matchedCount++;
        } else if (courseName.includes(token)) {
          keywordScore += 35;
          matchedCount++;
        }

        if (wordRegex.test(courseDesc) || wordRegex.test(partnerName)) {
          keywordScore += 20;
          matchedCount++;
        } else if (courseDesc.includes(token) || partnerName.includes(token)) {
          keywordScore += 12;
          matchedCount++;
        }
      });

      if (courseName.includes(cleanInterest)) {
        keywordScore += 15;
      }

      const cappedKeywordScore = Math.min(70, keywordScore);
      rawScore += cappedKeywordScore;

      if (matchedCount > 0) {
        reasons.push('Sesuai minat program');
      }
    }

    if (categoryId) {
      maxScore += 30;
      if (String(course.CategoryId) === String(categoryId)) {
        rawScore += 30;
        reasons.push(`Metode ${categoryName} cocok`);
      }
    }

    if (tokens.length > 0 && rawScore === 0) {
      return { course, matchScore: 0, matchReasons: [] };
    }

    const matchScore = maxScore > 0
      ? Math.min(100, Math.round((rawScore / maxScore) * 100))
      : 0;

    return {
      course,
      matchScore,
      matchReasons: reasons
    };
  });

  return results
    .filter((item) => item.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore);
}

module.exports = { matchCourses };