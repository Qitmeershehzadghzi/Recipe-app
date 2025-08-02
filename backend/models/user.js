const mongoose =require('mongoose')
let userSchema =mongoose.Schema({
email:{
    required:true,
    type:String,
    unique:true
},
password:{
        required:true,
    type:String,
}

},{timestamps:true})
module.exports=mongoose.model('user',userSchema)