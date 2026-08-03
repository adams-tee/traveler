//var fs = require('fs');
//var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

const tripEndpoint = 'http://localhost:3000/api/trips'; // Replace with your actual API endpoint    
const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};
//Get Travel View
const travel = async (req, res, next) => {

    await fetch(tripEndpoint, options)
        .then(response => response.json())
        .then(json => {
            let message = null
            if(!(json instanceof Array)) {
                message = 'API Error.';
                json = []
            } else {
                if (!json.length) {
                    message = 'No trips available.';
                }
            }
            res.render('travel', { title: 'Travlr Getaways', trips: json, message });
        })
        .catch(error => {
            console.error('Error fetching trips:', error);
            next(error); // Pass the error to the error handler
        });
    }

module.exports = {
    travel
};