let express =require('express')
let router =express()
let {userLogin,userSignUp,getUser} =require('../controller/user')
router.post('/signup',userSignUp)
router.post('/login',userLogin)
router.get('/user/:id',getUser)

module.exports=router