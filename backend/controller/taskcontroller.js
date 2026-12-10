const Task=require("../models/task")
const createTask=async(req,res)=>
{
    try{
    const{title,description,status}=req.body
    if(!title)
    {
        return res.status(400).json({
            success:false,
            message:"No task found"
        })
    }
    const task=await Task.create({
        title,
        description,
        status,
        user:req.user.id
    })
   res.status(200).json({
    success:true,
    message:"Task created successfully",
    task
   })
   
}
catch(error)
{
    return res.status(500).json({
        success:false,
        message:error.message
    })
}
}


const getTask=async(req,res)=>{
    try{
    const tasks=await Task.find({user:req.user.id})
    res.status(200).json({
        success:true,
        tasks
    })
    }
    catch(error)
    {
         res.status(500).json({
            success:false,
            message:error.message
         })
    }

}

const updateTask = async (req, res) => {
    try {

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const deleteTask=async(req,res)=>
{
try
{
    const task=await  Task.findOneAndDelete({_id: req.params.id,user:req.user.id})
    if(!task)
    {
        return res.status(404).json({
            success:false,
            message:"Task Not found"
        })
    }
    res.status(200).json({
        success:true,
        message:"Task Deleted Successfully"
    })

}
catch(error)
{
    res.status(500).json({
        success:false,
        message:error.message
    })
}
}


module.exports={createTask,deleteTask,getTask,updateTask}