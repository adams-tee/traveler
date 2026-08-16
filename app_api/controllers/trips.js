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

    const tripsAddTrip = async (req, res) => {
        const newTrip = new Trip ({

         code: req.body.code,
         name: req.body.name,
         length: req.body.length,
         start: req.body.start,
         resort: req.body.resort,
         perPerson: req.body.perPerson,
         image: req.body.image,
         description: req.body.description
        }); // Create a new Trip instance with the request body

        const q = await newTrip.save(); // Save 
        if (!q) {
            return res.status(400).json({ message: 'Trip not added' });
        } else {
            return res.status(201).json(q); // Return the newly created trip as JSON
        }
    }
module.exports = {
    getTrips,
    getTripsByCode,
    tripsAddTrip
};
