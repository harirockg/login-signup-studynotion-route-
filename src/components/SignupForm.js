import React from 'react'
import { useState } from 'react';
import { AiOutlineEyeInvisible, AiOutlineEye } from "react-icons/ai";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";


const SignupForm = ({ setIsLoggedIn }) => {
    const navigate = useNavigate();
    const[formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const[showPassword, setShowPassword] = useState(false);
    const[showConfirmPassword, setShowConfirmPassword] = useState(false);
    const[accountType, setAccountType] = useState("student");

    function changeHandler(event) {
        setFormData((prevData) => {
            return{
                ...prevData,
                [event.target.name]: event.target.value
            }
        })
    }

    function submitHandler(event) {
        event.preventDefault();
        if(formData.password !== formData.confirmPassword){
            toast.error("Passwords do not match");
            
            return;
        }
        
        setIsLoggedIn(true);
        toast.success("Account Created");
        const accountData={
            ...formData
        }

        const finalData = {
            ...accountData,
            accountType
        }

        console.log("printing final account data");
        console.log(finalData);
        navigate("/dashboard");
    }

  return (
    <div className="mt-8">
        {/* {student instructot tab} */}
        <div className="flex bg-slate-800 max-w-max rounded-full p-1 gap-x-1">
            <button
            className={`${accountType === "student"
            ?
            "bg-slate-900 text-slate-50"
            : "bg-transparent text-slate-200"} py-2 px-5 rounded-full transition-all duration-200`}
            onClick={() => setAccountType("student")}
            >Student </button>

            <button
            className={`${accountType === "instructor"
            ?
            "bg-slate-900 text-slate-50"
            : "bg-transparent text-slate-200"} py-2 px-5 rounded-full transition-all duration-200`}
            onClick={() => setAccountType("instructor")}
            >Instructor </button>
        </div>

        <form onSubmit={submitHandler} className="flex flex-col w-full gap-y-4 mt-6">
            {/* first name and last name */}
            <div className="flex gap-x-4">
                <label className="w-full">
                    <p className="text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]">First Name<sup className="text-pink-300">*</sup></p>
                    <input
                        required
                        type="text"
                        name="firstName"
                        onChange={changeHandler}
                        placeholder="Enter your first name"
                        value={formData.firstName}
                        className="bg-slate-900 rounded-[0.75rem] w-full p-[12px] text-slate-50"
                    />
                </label>

                <label className="w-full">
                    <p className="text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]">Last Name<sup className="text-pink-300">*</sup></p>
                    <input
                        required
                        type="text"
                        name="lastName"
                        onChange={changeHandler}
                        placeholder="Enter your last name"
                        value={formData.lastName}
                        className="bg-slate-900 rounded-[0.75rem] w-full p-[12px] text-slate-50"
                    />
                </label>
            </div>

            {/* for email Address */}
            <label className="w-full">
                    <p className="text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]">Email Address<sup className="text-pink-300">*</sup></p>
                    <input
                        required
                        type="email"
                        name="email"
                        onChange={changeHandler}
                        placeholder="Enter your email address"
                        value={formData.email}
                        className="bg-slate-900 rounded-[0.75rem] w-full p-[12px] text-slate-50"
                    />
            </label>

            {/* create password and confirm password */}
            <div className="flex gap-x-4">
                <label className="w-full relative">
                    <p className="text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]">Create Password<sup className="text-pink-300">*</sup></p>
                    <input
                        required
                        type={showPassword ? ("text") : ("password")}
                        name="password"
                        onChange={changeHandler}
                        placeholder="Create a password"
                        value={formData.password}
                        className="bg-slate-900 rounded-[0.75rem] w-full p-[12px] text-slate-50"
                    />
                    <span onClick={() =>setShowPassword((prev) => !prev)}
                        className="absolute top-[38px] right-3 z-10 cursor-pointer">
                        {showPassword ? (<AiOutlineEyeInvisible />) : (<AiOutlineEye />)}
                    </span>
                </label>

                <label className="w-full relative">
                    <p className="text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]">Confirm Password<sup className="text-pink-300">*</sup></p>
                    <input
                        required
                        type={showConfirmPassword ? ("text") : ("password")}
                        name="confirmPassword"
                        onChange={changeHandler}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        className="bg-slate-900 rounded-[0.75rem] w-full p-[12px] text-slate-50"
                    />
                    <span 
                    className="absolute top-[38px] right-1.5 z-10 cursor-pointer"
                    onClick={() =>setShowConfirmPassword((prev) => !prev)}
                        >
                        {showConfirmPassword ? (<AiOutlineEyeInvisible />) : (<AiOutlineEye />)}
                    </span>
                </label>
            </div>
        <button className="bg-yellow-500 py-[8px] px-[12px] rounded-[8px] mt-6 font-semibold text-slate-900">
            Create Account
        </button>
        </form>
    </div>
  )
}

export default SignupForm;