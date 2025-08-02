const model =require('../models/recipe')
const getAllRecipes =async(req,res)=>{
     const recipe =await model.find(req.params.id)
    return res.json(recipe)
}
    

const getAllRecipe =async(req,res)=>{
     const recipe =await model.findById(req.params.id)
    return res.json(recipe)
}
const createRecipe =async(req,res)=>{
 const {title,ingrediants,instruction,time}=req.body
 if(!title || !ingrediants || !instruction){
    res.json({message:"Field are Required"})
 }
 const NewRecipe =await model.create({
    title,ingrediants,instruction,time
 })
 return res.json(NewRecipe)
    
}
const updateRecipe = async (req, res) => {
  const { title, ingrediants, instruction, time } = req.body;

  try {
    const recipe = await model.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    const updatedRecipe = await model.findByIdAndUpdate(
      req.params.id,
      { title, ingrediants, instruction, time },
      { new: true }
    );

    res.json(updatedRecipe);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

      

    

const deleteRecipe =(req,res)=>{
    res.json({message:'hello world'});
    
}

module.exports={getAllRecipes,getAllRecipe,createRecipe,deleteRecipe,updateRecipe}