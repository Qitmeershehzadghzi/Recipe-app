const monngoose =require('mongoose')
const connectDb = async()=>{
    await monngoose.connect(process.env.MONGO_URL)
    .then(()=>console.log('mongodb is connected'))
    .catch(err=>console.log(err));
   
    
}
module.exports =connectDb