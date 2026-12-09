import { useEffect } from "react";
import { useState } from "react";
import API from "../../components/api";

function Details() {
    const[userdata,setUserdata]=useState([])
    useEffect(()=>
    {    const  getdata=async()=>
        {
        try{
           const token=localStorage.getItem("token")
           const response=await API.get("/api/users/getusers",
           {
            headers:{
                Authorization:`Bearer ${token}`
            }
           });
            if(response.data.success===true)
            {
                setUserdata(response.data.data)
            }
            else{
                console.log("There is no data")
            }
                    
         }
        catch(error)
    {
        console.log(error.response.data)
    } }
    getdata()
    },[])
    return ( <>
    <h1>Welcome to Admin Dashboard</h1>
    {userdata.length > 0 ? (
    <table>
        <thead>
            <th>S.no</th>
            <th>User_id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>

        </thead>
        <tbody>
        {userdata.map((user,index)=>
        (
            <tr key={user._id}>
                <td>{index+1}</td>
                <td>{user._id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>

            </tr>            
        ))}
        </tbody>


    </table>
    ) : (
        <p>No users found.</p>
    )}
     </>);
}

export default Details;