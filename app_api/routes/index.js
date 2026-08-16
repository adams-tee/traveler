var express = require('express');
var router = express.Router();
const tripsController = require('../controllers/trips');

/* GET trips. */
router
.route('/trips')
.get(tripsController.getTrips)
.post(tripsController.tripsAddTrip);

router.get('/trips/:tripCode', tripsController.getTripsByCode);

module.exports = router;
