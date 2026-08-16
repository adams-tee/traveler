const jwt = require('jsonwebtoken');
const User = require('../models/users');
const passport = require('passport');

const registerUser = async (req, res) => {
    try {
        const { email, name, password } = req.body;
        if (!email || !name || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existing = await User.findOne({ email }).exec();
        if (existing) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        const user = new User({ email, name });
        user.setPassword(password);
        const q = await user.save();
        if (!q) {
            return res.status(400).json({ message: 'User not registered' });
        }

        const token = user.generateJWT();
        return res.status(200).json({ token });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const loginUser = (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
    }

    // Delegate authentication to passport module
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        if (user) { // Auth succeeded - generate JWT and return to caller
            const token = user.generateJWT();
            return res.status(200).json({ token });
        } else { // Auth failed return error
            return res.status(401).json(info);
        }
    })(req, res, next);
};


// const authenticationJWT = (req, res, next) => {
//     const authHeader = req.headers.authorization || req.headers.Authorization;
//     if (!authHeader) {
//         return res.status(401).json({ message: 'Authorization header missing' });
//     }

//     const parts = authHeader.split(' ');
//     if (parts.length !== 2 || parts[0] !== 'Bearer') {
//         return res.status(401).json({ message: 'Invalid Authorization header format' });
//     }

//     const token = parts[1];
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (err) {
//         return res.status(401).json({ message: 'Invalid token' });
//     }
//};

module.exports = {
    registerUser,
    loginUser,
    //authenticationJWT
};