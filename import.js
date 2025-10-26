const express = require('express');
const multer = require('multer');
const router = express.Router();
const auth = require('../middleware/auth');
const { importCSV, exportCSV } = require('../controllers/importController');

const upload = multer({ dest: '/tmp/uploads' });

router.use(auth);
router.post('/csv', upload.single('file'), importCSV);
router.get('/csv', exportCSV);

module.exports = router;