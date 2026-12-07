const User = require("../models/user")


const getusers=async(req,res,next)=>{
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
const getuserById=async(req,res,next)=>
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
const updateuserprofile=async(req,res,next)=>
{
    try
    {
        const{id,name,email,age}=req.body
        const update={}
        if(id===undefined)
        {
            return res.status(400).json({
                success:false,
                message:"no user found"
            })
        }
        if(name!=undefined) update.name=name
        if(email!=undefined) update.email=email
        if(age!=undefined) update.age=age

        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:"No new updates are made  ||  No Valid Fields are made"
            })
        }
            const updateuser=await User.findByIdAndUpdate(
                id,
                update,{
                    new:true,
                    runValidators:true

                }
            ).select("-password")
            if(!updateuser)
            {
                return res.status(404).json({
                    success:false,
                    message:"No user found"
                })
            }
            res.status(200).json({
                
                success:true,
                message:"Updated successfully"
                })
            

    }
    catch(error)
    {
        next(error)
    }
}



module.exports = {getusers,getuserById,updateuserprofile}