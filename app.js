require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const methodOverride = require('method-override');
const jwt = require('jsonwebtoken'); 
const User = require('./models/User'); 
const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride('_method'));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


app.use(async (req, res, next) => {
    const token = req.cookies.jwt;
    
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.id);
            if (user) {
                console.log(`--- 👤 משתמש מזוהה: ${user.username} [תפקיד: ${user.role}] ---`);
                res.locals.user = user;
            }
        } catch (err) {
            console.log("--- ❌ שגיאה באימות הטוקן ---");
            res.locals.user = null;
        }
    } else {
        console.log("--- 👤 גלישה כאורח (אין טוקן) ---");
        res.locals.user = null;
    }
    next();
});
app.use('/', authRoutes);
app.use('/', recipeRoutes);


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('--- ✅ MongoDB Connected ---'))
  .catch(err => console.log('--- ❌ Connection Error:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`--- 🚀 Server running on: http://localhost:${PORT} ---`);
});