const express = require('express');
const router = express.Router();
const { getDashboardStats, getConsultationsByStatus } = require('../controllers/statsController');
const verifyToken = require('../middlewares/authMiddleware');

router.get('/dashboard', verifyToken, getDashboardStats);
router.get('/consultations-by-status', verifyToken, getConsultationsByStatus);

module.exports = router;
