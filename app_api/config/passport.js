const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');
const Users = require('../models/users');
const User = mongoose.model('users');

passport.use(
    new LocalStrategy({
        usernameField: 'email',
    },
    async (email, password, done) => {
        const q = await User.findOne({ email: email }).exec();
        if (!q) {
            return done(null, false, { message: 'Invalid email or password' });
        }
        if (!q.validPassword(password)) {
            return done(null, false, { message: 'Invalid email or password' });
        }
        return done(null, q);
    }
));