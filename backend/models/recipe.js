const mongoose =require('mongoose')
const recipeSchema =mongoose.Schema({
    title:{
        type:String,
        required :true
    },
    ingrediants:{
        type:String,
        required :true
    },
    instruction:{
        type:String,
        required :true
    },
    time:{
        type:String,
    },
    coverImage:{
        type:String,
    },
},{timestamps:true})
module.exports=mongoose.model('recipe',recipeSchema)