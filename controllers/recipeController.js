const Recipe = require('../models/Recipe');


exports.getAllRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find().sort('-createdAt');
        res.render('index', { recipes });
    } catch (err) {
        res.status(500).send('שגיאת שרת');
    }
};


exports.getRecipeDetails = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        res.render('recipeDetails', { recipe });
    } catch (err) {
        res.redirect('/');
    }
};

exports.renderAddPage = (req, res) => res.render('addRecipe');


exports.createRecipe = async (req, res) => {
    try {
        const { title, image, description, ingredients, instructions } = req.body;

        const ingredientsArray = ingredients
            ? ingredients.split(',').map(i => i.trim())
            : [];

        const newRecipe = await Recipe.create({
            title, image, description, instructions,
            ingredients: ingredientsArray
        });

        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.json({
                message: 'המתכון נוצר בהצלחה',
                recipe: newRecipe
            });
        }

        res.redirect('/');

    } catch (err) {
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(500).json({ error: 'חובה למלא את כל השדות' });
        }
        res.render('addRecipe', { error: 'חובה למלא את כל השדות' });
    }
};


exports.renderEditPage = async (req, res) => {
    const recipe = await Recipe.findById(req.params.id);
    res.render('editRecipe', { recipe });
};


exports.updateRecipe = async (req, res) => {
    try {
        const { title, image, description, ingredients, instructions } = req.body;
        const ingredientsArray = ingredients
            ? ingredients.split(',').map(i => i.trim())
            : [];

        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            { title, image, description, instructions, ingredients: ingredientsArray },
            { new: true }
        );

        // אם הבקשה מגיעה מ-API
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.json({
                message: 'המתכון עודכן בהצלחה',
                recipe: updatedRecipe
            });
        }

       
        res.redirect(`/recipe/${req.params.id}`);

    } catch (err) {
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(500).json({ error: 'שגיאה בעדכון' });
        }
        res.send('שגיאה בעדכון');
    }
};
exports.deleteRecipe = async (req, res) => {
    try {
        await Recipe.findByIdAndDelete(req.params.id);

        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.json({ message: 'המתכון נמחק בהצלחה' });
        }

        res.redirect('/');

    } catch (err) {
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(500).json({ error: 'שגיאה במחיקה' });
        }
        res.status(500).send('שגיאה במחיקה');
    }
};