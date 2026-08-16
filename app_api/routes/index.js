var express = require('express');
var router = express.Router();
const tripsController = require('../controllers/trips');

/* GET trips. */
router
.route('/trips')
.get(tripsController.getTrips)
.post(tripsController.tripsAddTrip);

router
.route('/trips/:tripCode')
.get(tripsController.getTripsByCode)
.put(tripsController.tripsUpdateTrip);

module.exports = router;
