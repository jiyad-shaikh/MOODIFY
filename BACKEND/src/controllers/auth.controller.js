const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const blacklistModel = require('../models/blacklist.model');
const redis = require('../config/cache');


const register = async (req, res) => {
    const { username, email, password } = req.body;

    const isUserExist = await userModel.findOne({ 
        $or: [
            { username },
            { email }
        ]
    });

    if (isUserExist) {
        return res.status(400).json({ message: 'User already exist' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({ 
        id: user._id,
        username: user.username 
    }, process.env.JWT_SECRET, { expiresIn: '3d' });

    res.cookie('token', token)

    return res.status(201).json({ 
        message: 'User created successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
     });
};

const login = async (req, res) => {
    const { email, username, password } = req.body;

    const user = await userModel.findOne({ 
        $or: [
            { username },
            { email }
        ]
    }).select('+password');

    if (!user) {
        return res.status(404).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(404).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ 
        id: user._id,
        username: user.username 
    }, process.env.JWT_SECRET, { expiresIn: '3d' });

    res.cookie('token', token)

    return res.status(200).json({ 
        message: 'User logged in successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
     });
};

const getMe = async (req,res) => {
    const user = await userModel.findById(req.user.id);
    return res.status(200).json({ 
        message: 'User fetched successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
     });
}

const logout = async(req,res) => {
    const token = req.cookies.token;

    res.clearCookie('token');

    await redis.set(token, 'blacklisted');

    return res.status(200).json({ message: 'User logged out successfully' });
}

module.exports = { register, login , getMe, logout };