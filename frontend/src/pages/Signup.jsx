import { useState } from "react";
import api from "../api/axios";


export default function Signup(){
   const [form , setform] = useState({
    name:"",
    email:"",
    password:""
   })

   const handleChanges=(e)=>{

   }

   const handleSubmit = async(e)=>{
    e.preventDefault();
   }

   return (
    <>
    <div  className="flex items-center justify-center min-h-screen bg-gray-800 px-4">
       <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">sign Up</h2>

        <form className="">
            <input type="name" 
            placeholder="enter name.." 
            className="w-full px-4 py-3 mt-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" ></input>

            <input type="email"
            placeholder="enter email.."
            className="w-full px-4 py-3 mt-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"></input>

            <input type="password"
            placeholder="enter password.."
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