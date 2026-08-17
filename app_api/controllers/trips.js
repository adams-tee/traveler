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


   // PUT: /trips/:tripCode - Adds a new Trip
// Regardless of outcome, response must include HTML statu code
// and JSON message to the requesting client
const tripsUpdateTrip = async(req, res) => {
// Uncomment for debugging
console.log(req.params);
console.log(req.body);
const q = await Model
.findOneAndUpdate(
{ 'code' : req.params.tripCode },
{
code: req.body.code,
name: req.body.name,
length: req.body.length,
start: req.body.start,
resort: req.body.resort,
perPerson: req.body.perPerson,
image: req.body.image,
description: req.body.description
}
)
.exec();
if(!q)
{ // Database returned no data
return res
.status(400)
.json(err);

} else { // Return resulting updated trip
return res
.status(201)
.json(q);
}
// Uncomment the following line to show results of
operation
// on the console
// console.log(q);
};    

const tripsDeleteTrip = async (req, res) => {
   try {
      const q = await Model.findOneAndDelete({ code: req.params.tripCode }).exec();
      if (!q) {
         return res.status(404).json({ message: 'Trip not found' });
      }
      return res.status(204).json({});
   } catch (err) {
      return res.status(500).json({ message: err.message });
   }
};    

module.exports = {
   getTrips,
   getTripsByCode,
   tripsAddTrip,
   tripsUpdateTrip,
   tripsDeleteTrip
};
