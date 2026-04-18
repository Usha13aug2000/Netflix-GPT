import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [signUpForm, setSignUpForm]=useState(false);
  const handleForm=()=>{
    setSignUpForm(!signUpForm);
  }
  return (
    <>
      <div className="relative w-full h-screen ">
        {/* BG */}
        <img
          className="absolute object-cover w-full h-full inset-0 brightness-125"
          src="https://occ.a.nflxso.net/dnm/api/v6/iMyKkw5SVrkCXbCfSBEb_Pjar5Y/AAAAQBTxE26zgLJoqZnmxUCfZtVJ2HbJUsVonZ_9Uo-pn68zarPK.png"
          alt="bg"
        />

        {/* G */}
        {/* <img
          className=" absolute w-44 my-5 mx-40 z-10 "
          src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-03-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
          alt="Netflix Logo"
        /> */}
        <Header/>
        <div className="absolute top-24 left-0 w-full h-[1px] bg-white/20"></div>
        {/* cntent starts here */}
        <div className=" flex items-center justify-center inset-0 absolute">
          <div className="text-white w-full max-w-md px-6">
            <h1 className=" text-3xl font-bold mb-2">Enter your info</h1>
            <p className="text-gray-300 mb-4">
              {signUpForm?"Sign in":"Sign up"} or get started with a new account.
            </p>
            {!signUpForm &&
              <input placeholder="Enter your Cute Name"
                className="p-4 bg-black/70 text-white border-gray-500 w-full outline-none"/>
            }
            <input
              placeholder="Enter Mobile Number or Email"
              className="p-4 bg-black/70 text-white border-gray-500 w-full outline-none"
            />
             <input
              placeholder="Enter Password"
              className="p-4 bg-black/70 text-white border-gray-500 w-full outline-none mt-2"
            />
            <button className="bg-red-600 p-4 mt-5 font-bold text-lg w-full rounded font-semibold">
              {signUpForm?"Continue":"Get Start"}
            </button>
            <div className="text-gray-500 mt-5">Get Help ▼</div>
             <p className="text-gray-500 mt-5 cursor-pointer">
            {signUpForm?" New Use register now.":"Already Your My Netlfix Buddy"} <span className="text-white" onClick={handleForm}>Sign Up</span>
              </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;


