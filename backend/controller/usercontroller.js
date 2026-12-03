const User = require("../models/user")


const getusers=async(req,res)=>{
    try{
        const users=await User.find().select("-password" )
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }
    catch(error)
    {
       next(error)

    }
}
const getuserById=async(req,res)=>
{
    try{
        const userdata= await User.findById(req.user.id).select("-password")  //comes from authmiddleware
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:userdata
        })
    }
    catch(error)
    {
       next(error)
    }

}


module.exports = {getusers,getuserById}