const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const { protect, restrictToAdmin, checkRecipeExists } = require('../middleware/authMiddleware');

router.get('/', recipeController.getAllRecipes);
router.get('/recipe/:id', checkRecipeExists, recipeController.getRecipeDetails);

router.get('/add', protect, recipeController.renderAddPage);
router.post('/add', protect, recipeController.createRecipe);

router.get('/edit/:id', protect, restrictToAdmin, checkRecipeExists, recipeController.renderEditPage);
router.put('/edit/:id', protect, restrictToAdmin, checkRecipeExists, recipeController.updateRecipe);
router.delete('/delete/:id', protect, restrictToAdmin, checkRecipeExists, recipeController.deleteRecipe);

module.exports = router;