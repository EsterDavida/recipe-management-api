const jwt = require('jsonwebtoken');
const User = require('../models/User');


exports.protect = async (req, res, next) => {
    try {
        const token = req.cookies.jwt;
        if (!token) return res.redirect('/login');

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const currentUser = await User.findById(decoded.id);
        
        if (!currentUser) return res.redirect('/login');

        req.user = currentUser;
        res.locals.user = currentUser; 
        next();
    } catch (err) {
        res.redirect('/login');
    }
};


exports.restrictToAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).send('אין לך הרשאה לבצע פעולה זו');
    }
    next();
};


const Recipe = require('../models/Recipe');
exports.checkRecipeExists = async (req, res, next) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) return res.status(404).send('המתכון לא נמצא');
        next();
    } catch (err) {
        res.status(400).send('ID לא תקין');
    }
};