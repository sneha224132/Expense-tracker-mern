const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { monthlySummary } = require('../controllers/analyticsController');

router.use(auth);
router.get('/summary', monthlySummary);

module.exports = router;