const express=require("express")
const cors=require("cors")
const connectDB = require("./config/db")
const dotenv=require("dotenv")

dotenv.config()
connectDB()
const app = express()
const allowedorigins=["http://localhost:5173"]
const corsOptions={
    origin:function (origin ,callback)
    {
        if(!origin)
        {
            return callback(null,true)
        }
        else if(allowedorigins.includes(origin))
        {
            return callback(null,true)
        }
        else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods:["GET","POST","PUT","PATCH","DELETE"],
    allowedHeaders:["Content-Type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())

const authRoutes=require("./routes/authroutes")
const userRoutes=require("./routes/userroutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware");


app.use(limiter);
app.use("/api/users",limiter,userRoutes)
app.use("/api/auth",limiter,authRoutes)
app.use(errormiddleware)

app.listen(5000,()=>
{
    console.log("the backend is running on the port 5000")
})