let user =require('../models/user')
let bcrypt =require('bcrypt')
let jwt =require('jsonwebtoken')



const userSignUp=async(req,res)=>{
    let {email,password}=req.body
    if(!email || !password){
        return res.status(400).json({message:'email and password are required'})
    }
    let User =await user.findOne({email})
    if(User){
        res.status(500).json({message:'email already exist'})
    }
    const hashPass = await bcrypt.hash(password,10)
    const newUser =await user.create({
        email,
        password:hashPass
    })
    let token =jwt.sign({email,id:newUser._id},process.env.SECERAT_KEY)
res.status(200).json({token,newUser})
}
const userLogin=async(req,res)=>{
let {email,password}=req.body
    if(!email || !password){
        return res.status(400).json({message:'email and password are required'})
    }
        let User =await user.findOne({email})
        if(User && bcrypt.compare(password,User.password)){
                let token =jwt.sign({email,id:User._id},process.env.SECERAT_KEY)
res.status(200).json({token,User})
        }
        else{
            res.status(400).json({message:'invalid crendientials'})
        }

}
const getUser = async (req, res) => {
  try {
    const foundUser = await user.findById(req.params.id);

    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ email: foundUser.email });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
module.exports ={userSignUp,userLogin,getUser}