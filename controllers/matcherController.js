const { Op } = require('sequelize');
const { Course, Partner, Category } = require('../models');
const { matchCourses } = require('../helpers/smartMatcher');

class MatcherController {
  static async showMatcher(req, res) {
    try {
      const categories = await Category.findAll({ order: [['id', 'ASC']] });
      const { interest = '', categoryId = '' } = req.query;

      let recommendations = null;
      const hasQuery = Boolean(interest.trim() || categoryId);

      if (hasQuery) {
        const where = {};

        if (interest.trim()) {
          where[Op.or] = [
            { name: { [Op.iLike]: `%${interest.trim()}%` } },
            { description: { [Op.iLike]: `%${interest.trim()}%` } }
          ];
        }

        if (categoryId) {
          where.CategoryId = categoryId;
        }

        const courses = await Course.findAll({
          where,
          include: [Partner, Category],
          order: [['id', 'ASC']]
        });

        recommendations = matchCourses(courses, { interest, categoryId });
      }

      res.render('matcher/index', {
        title: 'Smart Learning Matcher - EduCoding',
        categories,
        recommendations,
        hasQuery,
        query: { interest, categoryId },
        error: req.query.error || null,
        success: req.query.success || null
      });
    } catch (error) {
      res.send(error);
    }
  }
}

module.exports = MatcherController;