const express =require('express')
const app =express()
const dotenv =require('dotenv')
const connectDB =require('./config/connectionDB')
const cors =require('cors')
app.use(express.json())
app.use(express.urlencoded({extended:true}))
dotenv.config()
connectDB()
app.use(cors())
const port =process.env.port ||3000
app.use('/recipe',require('./routes/recipe'))
app.use('/',require('./routes/user'))
app.get('/',(req,res)=>{
   res.json({message:'hello world'});
    
})
app.listen(port,(err)=>{
console.log(`port is running in ${port}`);

})