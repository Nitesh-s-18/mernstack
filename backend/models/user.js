const mongoose=require("mongoose");


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        minlength:[3,"Name must be of minimum 3 characters"],
        required:[true,"Details must be filled"],
        trim:true
    
    },
    email:{
        type:String,
        unique:true,
        required:[true,"Details must be filled"],
        trim:true,
        lowercase:true
    
    },
    password:{
        type:String,
        required:[true,"Details must be filled"],
        minlength:[3,"Minimum length must be 3"]    
    },
    age:{
        type:Number,
        required:[true,"Details must be filled"],    
    },
    role:{
        type:String,
        default:"user"        

    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})
module.exports=mongoose.model("User",userSchema);