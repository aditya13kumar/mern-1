import { useState } from "react";
import api from "../api/axios";


export default function Signup(){
   const [form , setform] = useState({
    name:"",
    email:"",
    password:""
   })

   const [msg, setmsg] = useState("");

   const handleChanges=(e)=>{
    setform({
      ...form,
      [e.target.name]:e.target.value
    })

   }

   const handleSubmit = async(e)=>{
    e.preventDefault()
       try {
        const response= await api.post("/auth/signup",form);
       } catch (error) {
        setmsg(error.response?.data?.message || "An ERROR OCCURRED");
       }
        
        console.log(response.data.message);
      
   }

   return (
    <>
    <div  className="flex items-center justify-center min-h-screen bg-gray-800 px-4">
       <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>

        {msg && (
          <div className="mb-4 text-center text-sm text-red-600 font-medium">
            {msg}
          </div>
        )}

        <form className="" onSubmit={handleSubmit}>
            <input type="name" 
            name="name"
            placeholder="enter name.."
            onChange={handleChanges}
            value={form.name} 
            className="w-full px-4 py-3 mt-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" ></input>

            <input type="email"
            name="email"
            placeholder="enter email.."
            onChange={handleChanges}
            value={form.email}
            className="w-full px-4 py-3 mt-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"></input>

            <input type="password"
            name="password"
            placeholder="enter password.."
            onChange={handleChanges}
            value={form.password}
            className="w-full px-4 py-3 mt-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"></input>


             <button
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300 ">
            Sign Up
          </button>
        </form>
         <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Login
          </span>
        </p>
           
       </div>
    </div>
    </>
   )
}