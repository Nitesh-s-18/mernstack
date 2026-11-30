const User = require("../models/user")

const registerUser = async(req, res) =>{
    try{
         console.log("Name:", req.body.name);
console.log("Email:", req.body.email);
console.log("Password:", req.body.password);
console.log("Age:", req.body.age);
       console.log("Backend received:", req.body);

const { name, email, password, age } = req.body || {};

console.log(name, email, password, age);

     if(!name||!email||!password||!age)
{
    return res.status(400).json({
        success:false,
        message:"all fields are required"
    })
}

            const existinguser= await User.findOne({email})

            if(existinguser)
            {
                 return res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email
                })
            }


        const data = new User({
            name,
            email,
            password,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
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

if (user.password !== password) {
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


module.exports = {registerUser,loginUser}