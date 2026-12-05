const express = require('express');
const router = express.Router();
const dynoController = require('../controllers/dynoController');

router.get('/public', dynoController.getPublicFeed);

module.exports = router;
