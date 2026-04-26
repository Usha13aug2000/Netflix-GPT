import React, { useRef, useState } from "react";
import Header from "./Header";
import { vaidateEmailPassword } from "../utils/Validations";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate} from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";

const Login = () => {
  const [signUpForm, setSignUpForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();
  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);
  const dispatch = useDispatch();

  const handleForm = () => {
    // setSignUpForm(!signUpForm);
    let message ;
    if (message) {
      setErrorMessage(message);
      return;
    }

    if (!signUpForm) {
      // SIGN UP
      message = vaidateEmailPassword(
      name.current.value,
      email.current.value,
      password.current.value,
    );
      console.log("sign up form submit");
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // console.log("User created:", userCredential.user);
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.value,
            photoURL: "https://avatars.githubusercontent.com/u/141835762?v=4",
          })
            .then(() => {
                 const { uid, email, displayName ,photoURL} = auth.currentUser;
                   dispatch(addUser({ uid:uid, email:email, displayName:displayName,photoURL:photoURL, }));
               navigate("/browser");
            })
            .catch((error) => {
                      setErrorMessage(error.message);
            });
         
        })
        .catch((error) => {
          setErrorMessage(error.message);
        });
    } else {
      message = vaidateEmailPassword(
     null,
      email.current.value,
      password.current.value,
    );
      // SIGN IN
      console.log("sign in form submit");
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          navigate("/browser");
        })
        .catch((error) => {
          setErrorMessage(error.message);
        });
    }
  };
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
        <Header />
        <div className="absolute top-24 left-0 w-full h-[1px] bg-white/20"></div>
        {/* cntent starts here */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className=" flex items-center justify-center inset-0 absolute">
            <div className="text-white w-full max-w-md px-6">
              <h1 className=" text-3xl font-bold mb-2">Enter your info</h1>
              <p className="text-gray-300 mb-4">
                {signUpForm ? "Sign in" : "Sign up"} or get started with a new
                account.
              </p>
              {!signUpForm && (
                <input
                  ref={name}
                  placeholder="Enter your Cute Name"
                  className="p-4 bg-black/70 text-white border-gray-500 w-full outline-none"
                />
              )}
              <input
                ref={email}
                placeholder="Enter Mobile Number or Email"
                className="p-4 bg-black/70 text-white border-gray-500 w-full outline-none"
              />
              <input
                ref={password}
                placeholder="Enter Password"
                className="p-4 bg-black/70 text-white border-gray-500 w-full outline-none mt-2"
              />
              <p className="text-red-500">{errorMessage}</p>
              <button
                className="bg-red-600 p-4 mt-5 font-bold text-lg w-full rounded font-semibold"
                onClick={handleForm}
              >
                {signUpForm ? "Continue" : "Get Start"}
              </button>
              <div className="text-gray-500 mt-5">Get Help ▼</div>
              <p
                className="text-gray-500 mt-5 cursor-pointer"
                onClick={() => setSignUpForm(!signUpForm)}
              >
                {signUpForm
                  ? " New Use register now."
                  : "Already Your My Netlfix Buddy"}{" "}
                <span className="text-white">Sign Up</span>
              </p>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
