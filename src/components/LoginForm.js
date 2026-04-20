import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineEyeInvisible, AiOutlineEye } from "react-icons/ai";
import { toast } from "react-hot-toast";

const LoginForm = ({ setIsLoggedIn }) => {

    //const setIsLoggedIn = props.setIsLoggedIn;
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const[showPassword, setShowPassword] = useState(false);

    function ChangeHandler(event) {
        setFormData((prevData) => {
            return{
                ...prevData,
                [event.target.name]: event.target.value
            }
        })
    }

    function submitHandler(event) {
        event.preventDefault();
        setIsLoggedIn(true);
        toast.success("Logged In");
        console.log("printing the formData");
        console.log(formData); 
        navigate("/dashboard");
    }

  return (
    <form onSubmit={submitHandler}
    className="flex flex-col w-full gap-y-4 mt-6">
        <label htmlFor="" className="w-full">
            <p className="text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]">
                Email Address <sup className="text-pink-300">*</sup>
            </p>
            <input
                required
                type="email"
                value={formData.email}
                onChange={ChangeHandler}
                placeholder="Enter your email address"
                name="email"
                className="bg-slate-900 rounded-[0.75rem] w-full p-[12px] text-slate-50"
            />
        </label>

        <label htmlFor="" className="w-full relative">
            <p className="text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]">
                Password <sup className="text-pink-300">*</sup>
            </p>
            <input
                required
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={ChangeHandler}
                placeholder="Enter your password"
                name="password"
                className="bg-slate-900 rounded-[0.75rem] w-full p-[12px] text-slate-50"
            />

            <span onClick={() =>setShowPassword((prev) => !prev)}
                className="absolute right-3 top-[38px] cursor-pointer ">
                {showPassword ? (<AiOutlineEyeInvisible />) : (<AiOutlineEye />)}
            </span>

            <Link to="#">
                <p className="text-xs mt-1 text-blue-100 max-w-max ml-auto">
                    Forgot Password?
                </p>
            </Link>

        </label>

        <button className="bg-yellow-500 py-[8px] px-[12px] rounded-[8px] mt-6 font-semibold text-slate-900">
            Sign In
        </button>
    </form>
  )
}

export default LoginForm;
