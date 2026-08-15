var express = require('express');
var router = express.Router();
const tripsController = require('../controllers/trips');

/* GET trips. */
router.get('/trips', tripsController.getTrips);

router.get('/trips/:tripCode', tripsController.getTripsByCode);

module.exports = router;
