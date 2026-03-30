const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};


exports.renderLogin = (req, res) => res.render('auth/login', { error: null });
exports.renderRegister = (req, res) => res.render('auth/register', { error: null });

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        

        console.log("נסיו לרישום משתמש חדש:", { username, email });

        const newUser = await User.create({ username, email, password });
        
        const token = signToken(newUser._id);
        res.cookie('jwt', token, { 
        httpOnly: true, 
        secure: false,  
        sameSite: 'lax', 
        maxAge: 24 * 60 * 60 * 1000 
});
        res.redirect('/');
    } catch (err) {
     
        console.error("שגיאת רישום מפורטת:", err);

        if (err.code === 11000) {
            return res.render('auth/register', { error: 'שם המשתמש או האימייל כבר קיימים במערכת' });
        }
        res.render('auth/register', { error: 'שגיאה ביצירת החשבון. ודא שהסיסמה ארוכה מספיק.' });
    }
};


exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.render('auth/login', { error: 'שם משתמש או סיסמה שגויים' });
        }

        const token = signToken(user._id);
        res.cookie('jwt', token, { httpOnly: true });
        res.redirect('/');
    } catch (err) {
        res.render('auth/login', { error: 'קרתה שגיאה במערכת' });
    }
};


exports.logout = (req, res) => {
    res.clearCookie('jwt');
    res.redirect('/login');
};