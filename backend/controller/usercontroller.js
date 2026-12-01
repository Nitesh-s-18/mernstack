// const { success } = require("zod");
const User = require("../models/user")
const bcrypt=require("bcrypt")

const registerUser = async(req, res) =>{
    try
  {        
            const { name, email, password, age } = req.body  ;

//      if(!name||!email||!password||!age)
// {
//     return res.status(400).json({
//         success:false,
//         message:"all fields are required"
//     })
// }
            
            const existinguser= await User.findOne({email})
          

            if(existinguser)

            {
                 return res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email
                })
            }

        const hasedpassword=await bcrypt.hash(password,5)
        const data = new User({
            name,
            email,
            password:hasedpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        if(error.response==="ValidationError")
        {
        return res.status(400).json({
            success: false,
            message:error.response.message
        })
        }
        if(error.code===11000)
        {
            return res.status(409).json({
                success:false,
                message:"user already exists "

            })
            
        }   
        return res.status(500).json({
            success:false,
             message:"Registration failed",
             data:error.response
        })    
    }

    
}

const loginUser=async(req,res)=>{
try{
const {email,password}=req.body
const user=await User.findOne({email})
if(!user)
{
    return res.status(400).json({
        success:false,
        message:"the user not found"
    })
}
const validpassword=await bcrypt.compare(password,user.password)
if (!validpassword) {
  return res.status(400).json({
    success: false,
    message: "the password is wrong"
  });
}

return res.status(200).json({
    success:true,
    message:"the login successful",
    userdata:{
        name:user.name,
        email:user.email,
        id:user._id,
        password:user.password,
        age:user.age

    }
})

}
catch(error)
{
    console.log(error)
}
}
const getusers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }
    catch(error)
    {
        res.status(500).json({
            success:false,
            message:"failed to fetch message",
            error:error.message
        })

    }
}


module.exports = {registerUser,loginUser,getusers}