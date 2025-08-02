const express =require('express')
const { getAllRecipes,getAllRecipe,updateRecipe,deleteRecipe,createRecipe } = require('../controller/recipe')
const router =express.Router()
router.get('/',getAllRecipes)
router.get('/:id',getAllRecipe)
router.post('/',createRecipe)
router.put('/:id',updateRecipe)
router.delete('/:id',deleteRecipe)
module.exports =router