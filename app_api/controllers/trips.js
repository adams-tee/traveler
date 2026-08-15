// integrate with mongodb to get data 
const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Require the Trip model
const Model = mongoose.model('trips'); // Use the Trip model    

const getTrips = async (req, res) => {
    
        const trips = await Model
        .find({}) // Fetch all trips from the database
        .exec();
    
     if (!trips) {
        return res.status(404).json({ message: 'No trips found' });
     } else {
        return res.status(200).json(trips); // Return the trips as JSON
     }
    };

const getTripsByCode = async (req, res) => {
    
        const trips = await Model
        .find({'code': req.params.tripCode}) // Fetch all trips from the database
        .exec();
    
     if (!trips) {
        return res.status(404).json({ message: 'No trips found' });
     } else {
        return res.status(200).json(trips); // Return the trips as JSON
     }
    };



module.exports = {
    getTrips,
    getTripsByCode
};
