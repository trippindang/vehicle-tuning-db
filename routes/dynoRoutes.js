const express = require('express');
const router = express.Router();
const dynoController = require('../controllers/dynoController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/public', dynoController.getPublicSetups);
router.post('/setup/:setup_id', authMiddleware, dynoController.addDynoRun);

module.exports = router;