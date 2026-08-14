const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const blacklistModel = require('../models/blacklist.model');
const redis = require('../config/cache');


const register = async (req, res) => {
    const { Username, email, Password } = req.body;

    const isUserExist = await userModel.findOne({ 
        $or: [
            { Username },
            { email }
        ]
    });

    if (isUserExist) {
        return res.status(400).json({ message: 'User already exist' });
    }

    const hashedPassword = await bcrypt.hash(Password, 10);

    const user = await userModel.create({
        Username,
        email,
        Password: hashedPassword
    });

    const token = jwt.sign({ 
        id: user._id,
        username: user.Username 
    }, process.env.JWT_SECRET, { expiresIn: '3d' });

    res.cookie('token', token)

    return res.status(201).json({ 
        message: 'User created successfully',
        user: {
            id: user._id,
            Username: user.Username,
            email: user.email
        }
     });
};

const login = async (req, res) => {
    const { email, Username, Password } = req.body;

    const user = await userModel.findOne({ 
        $or: [
            { Username },
            { email }
        ]
    }).select('+Password');

    if (!user) {
        return res.status(404).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(Password, user.Password);

    if (!isPasswordValid) {
        return res.status(404).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ 
        id: user._id,
        username: user.Username 
    }, process.env.JWT_SECRET, { expiresIn: '3d' });

    res.cookie('token', token)

    return res.status(200).json({ 
        message: 'User logged in successfully',
        user: {
            id: user._id,
            Username: user.Username,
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
            Username: user.Username,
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