import React from 'react';
import frameImage from "../assets/frame.png";
import SignupForm from './SignupForm';
import LoginForm from './LoginForm';
import { FcGoogle } from "react-icons/fc";

// const Template = (title,desc1,desc2,image,formtype,setIsLoggedIn) => {
const Template = ({title,desc1,desc2,image,formtype,setIsLoggedIn}) => {
  return (
    <div className="flex w-11/12 max-w-[1160px] py-12 mx-auto gap-y-0 gap-x-12 justify-between text-slate-100">
        <div className="w-11/12 max-w-[450px] flex flex-col">
            <h1 className="text-slate-50 font-semibold text-[1.875rem] leading-[2.375rem]">{title}</h1>
            <p className="text-[1.125rem] mt-4 leading-[1.625rem]">
                <span className="text-slate-100">{desc1}</span>
                <br/>
                <span className="text-blue-100 italic">{desc2}</span>
            </p>

            {formtype === "signup" ?
            (<SignupForm setIsLoggedIn={setIsLoggedIn} />):
            (<LoginForm setIsLoggedIn={setIsLoggedIn} />)}

            <div className="flex w-full items-center gap-x-2 my-4">
                <div className="h-[1px] bg-slate-800 w-full"></div>
                    <p className="uppercase text-slate-800 font-medium leading-[1.375rem]">OR</p>
                <div className="h-[1px] bg-slate-800 w-full"></div>
            </div>

            <button className="flex rounded-md items-center justify-center border border-slate-800 font-medium text-slate-100 px-[12px] py-[8px] gap-x-2 mt-6">
                <FcGoogle />
                <p>Sign in with Google</p>
            </button>       
                
            

        </div>

        <div className="relative w-11/12 max-w-[450px]">
            <img src={frameImage} 
            alt="signup" 
            width={558}
            height={584}
            loading="lazy" 
            />

            <img src={image} 
            alt="Students" 
            width={558}
            height={490}
            loading="lazy"
            className="absolute -top-4 right-4 " 
            />
        </div>
    </div>
  )
}

export default Template