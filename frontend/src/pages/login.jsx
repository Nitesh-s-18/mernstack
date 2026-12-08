  import {useState} from 'react'
import login from '../assets/login.jpg'
import { useLocation, useNavigate } from 'react-router-dom';
import { resgisterschema } from '../components/formschema/registerschema';
import { cache } from 'react';
import API from "../components/api";
import { jwtDecode } from 'jwt-decode';
function Login()
{
const location=useLocation()
const navigate=useNavigate()
const resgisterdata=location.state
const[logindata,setLogindata]=useState({email : "",password : "",});
function handlechange(e)
{ e.preventDefault()
 setLogindata({
  ...logindata,
  [e.target.name]: e.target.value
  
});

}
 
  const formsubmit=async(e)=>
  {
    e.preventDefault()
   try{
    
    const response=await API.post("/api/auth/login",logindata)
    console.log(response.data)
    if(response.data.success === true)
    {
      localStorage.setItem("token",response.data.token)
      const decode=jwtDecode(response.data.token)
      console.log(decode)
      if(decode.role === "admin")
      {
      alert("login successful")
      navigate("/admin/userdetails",{
        state:response.data.userdata
      })
    }
    else
    {
      alert("login successful")
        navigate("/dashboard",{
          state:response.data.userdata
        })
      
    }
    }

   }
   catch(error)
   {
    console.log(error.response.data)
   }
  }
  return( 
  <div> 
  {/*
   Email: <input type ="text"  placeholder='Enter your name' className='name'  value={email} onChange={(e) => setEmail(e.target.value)} /> <br />  
   Password: <input type ="password" placeholder='Enter your password' className='mail' value={password} onChange={(e) => {setPassword(e.target.value)}}  /><br/>
    <button type="submit" onClick ={()=> console.log(email,password)} >Submit   </button>
  */}
  
  <img src={login}  alt='Login banner' className="mx-auto mt-25 block h-35 w-auto" />
  <div className=" flex  justify-center items-center ">
    <div className='w max-w-sm  rounded-md border border-gray-400 bg-gray-100 px-6 shadow-md mt-4 pb-8 pt-4' >
  <form onSubmit= {formsubmit} className="">
    <h1 className=' text-center font-bold text-2xl '>LOGIN PAGE</h1>
   Email: <input type ="email" id="username"required  placeholder='Enter your name' className='block w-full rounded-md border border-gray-300 px-3 py-2 text-center text-sm'  name='email'onChange={handlechange} /> <br />  
   Password: <input type ="password" required placeholder='Enter your password' className='block w-full  rounded-md border border-gray-300 px-3 py-2' name='password' onChange={handlechange}  /><br/>
   <button type="submit" className='bg-indigo-500  mx-auto block rounded-sm px-3 py-1 font-semibold text-white hover:bg-indigo-500'>Submit </button>
   </form>
   </div>
   </div>
   </div>
    
   )}
   export default Login