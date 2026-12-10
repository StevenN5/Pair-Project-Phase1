const express = require('express');
const router = express.Router();
const { Partner } = require('../models');

const AuthController = require('../controllers/authController');
const CourseController = require('../controllers/courseController');
const PartnerController = require('../controllers/partnerController');
const EnrollmentController = require('../controllers/enrollmentController');
const MatcherController = require('../controllers/matcherController');

const {
  isLoggedIn,
  isGuest,
  isAdmin,
  isPartner,
  isAdminOrPartner,
  isStudent
} = require('../middlewares/auth');

// Landing Page
router.get('/', async (req, res) => {
  try {
    const partners = await Partner.findAll({ order: [['id', 'ASC']] });
    res.render('home', {
      title: 'EduCoding - Platform Penghubung Program Pendidikan',
      partners,
      error: req.query.error || null,
      success: req.query.success || null
    });
  } catch (err) {
    res.render('home', {
      title: 'EduCoding - Platform Penghubung Program Pendidikan',
      partners: [],
      error: null,
      success: null
    });
  }
});

// Authentication
router.get('/register', isGuest, AuthController.showRegister);
router.post('/register', isGuest, AuthController.register);
router.get('/login', isGuest, AuthController.showLogin);
router.post('/login', isGuest, AuthController.login);
router.get('/logout', isLoggedIn, AuthController.logout);

// Courses (Katalog & CRUD Program)
router.get('/courses', CourseController.listCourses);
router.get('/courses/add', isLoggedIn, isAdminOrPartner, CourseController.showAddForm);
router.post('/courses/add', isLoggedIn, isAdminOrPartner, CourseController.createCourse);
router.get('/courses/:id/edit', isLoggedIn, isAdminOrPartner, CourseController.showEditForm);
router.post('/courses/:id/edit', isLoggedIn, isAdminOrPartner, CourseController.updateCourse);
router.post('/courses/:id/delete', isLoggedIn, isAdminOrPartner, CourseController.deleteCourse);

// Partners (Admin CRUD & Partner Self-Profile)
router.get('/partners', isLoggedIn, isAdmin, PartnerController.listPartners);
router.get('/partners/add', isLoggedIn, isAdmin, PartnerController.showAddForm);
router.post('/partners/add', isLoggedIn, isAdmin, PartnerController.createPartner);
router.get('/partners/:id/edit', isLoggedIn, isAdmin, PartnerController.showEditForm);
router.post('/partners/:id/edit', isLoggedIn, isAdmin, PartnerController.updatePartner);
router.post('/partners/:id/delete', isLoggedIn, isAdmin, PartnerController.deletePartner);

router.get('/partner/profile', isLoggedIn, isPartner, PartnerController.showOwnProfile);
router.post('/partner/profile', isLoggedIn, isPartner, PartnerController.updateOwnProfile);

// Enrollments
router.get('/enrollments', isLoggedIn, EnrollmentController.myEnrollments);
router.post('/enrollments/enroll/:courseId', isLoggedIn, isStudent, EnrollmentController.enrollCourse);
router.post('/enrollments/:id/status', isLoggedIn, isAdmin, EnrollmentController.updateStatus);

// Smart Learning Matcher
router.get('/matcher', MatcherController.showMatcher);

module.exports = router;
