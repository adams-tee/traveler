const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

// Import your Mongoose connection and Model
require('./db'); // Ensure this imports your connection configuration
const Trip = require('./travlr'); // Ensure this points to your Trip schema file

const seedDB = async () => {
  try {
    // 1. Read JSON file safely using path.join
    const tripsPath = path.join(__dirname, '../../data/trips.json');
    const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

    // 2. Wait for Mongoose to be connected
    if (mongoose.connection.readyState !== 1) {
      await new Promise((resolve) => mongoose.connection.once('connected', resolve));
    }

    // 3. Clear existing data and seed new records
    await Trip.deleteMany({});
    console.log('Existing trips cleared.');

    await Trip.insertMany(trips);
    console.log('Database successfully seeded with trips!');

  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    // 4. Close database connection cleanly
    await mongoose.connection.close();
    process.exit(0);
  }
};

seedDB();