const express=require("express");
const router=express.Router();
const {getusers,getuserById}=require("../controller/usercontroller");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
router.get("/getusers",
    authmiddleware,authorizedrole("admin"),getusers
)
router.get("/getuserbyid",
    authmiddleware,getuserById
)



module.exports=router