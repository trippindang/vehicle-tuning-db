const express = require('express');
const router = express.Router();
const setupController = require('../controllers/setupController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.post('/vehicle/:vehicle_id', setupController.createSetup);
router.get('/:setup_id', setupController.getSetupDetail);
router.delete('/:setup_id', setupController.deleteSetup);

module.exports = router;