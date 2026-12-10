const dns=require("node:dns")
dns.setServers(["8.8.8.8","1.1.1.1"])
const express=require("express")
const cors=require("cors")
const connectDB = require("./config/db")
const dotenv=require("dotenv")

dotenv.config()
const app = express()
    const allowedorigins=["http://localhost:5173","https://mernstack-tau-swart.vercel.app"
    ]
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

const taskroutes = require("./routes/taskroutes");
app.use("/api/tasks", taskroutes);


app.use(errormiddleware)

const startServer = async () => {
    try {
        await connectDB()
        app.listen(5000, () => {
            console.log("the backend is running on the port 5000")
        })
    } catch (error) {
        if (error.code === "ECONNREFUSED" && error.syscall === "querySrv") {
            console.error("MongoDB SRV DNS lookup was refused. Check your DNS/network and Atlas hostname.")
        } else {
            console.error("MongoDB connection failed. Check MONGO_URI and Atlas network access.")
        }
        console.error(error.message)
        process.exit(1)
    }
}

startServer()