const  express=require("express")
const router=express.Router()

const{
    createTask,getTask,deleteTask,updateTask
}=require("../controller/taskcontroller")

const authmiddleware=require("../middleware/authmiddleware")

router.post("/create",authmiddleware,createTask)
router.get("/get",authmiddleware,getTask)
router.delete("/delete/:id",authmiddleware,deleteTask)
router.put("/update/:id",authmiddleware,updateTask)
module.exports=router