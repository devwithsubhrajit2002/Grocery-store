const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const user = new User(req.body);
    try {
        await user.save();
        res.status(201).send(user);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).send('Invalid email or password');
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).send('Invalid email or password');
        }
        const token = jwt.sign({ id: user._id, role: user.role }, 'your_jwt_secret', { expiresIn: '1d' });
        res.send({ token });
    } catch (error) {
        res.status(500).send(error);
    }
};

exports.auth = (roles = []) => {
    return (req, res, next) => {
        const token = req.header('Authorization').replace('Bearer ', '');
        if (!token) {
            return res.status(401).send('Access denied');
        }
        try {
            const decoded = jwt.verify(token, 'your_jwt_secret');
            req.user = decoded;
            if (roles.length && !roles.includes(req.user.role)) {
                return res.status(403).send('Access denied');
            }
            next();
        } catch (error) {
            res.status(400).send('Invalid token');
        }
    };
};
