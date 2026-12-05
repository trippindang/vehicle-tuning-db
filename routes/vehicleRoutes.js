const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', vehicleController.getMyVehicles);
router.post('/', vehicleController.addVehicle);
router.delete('/:id', vehicleController.deleteVehicle);

module.exports = router;