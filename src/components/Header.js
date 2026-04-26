import React from 'react'
import { useNavigate } from 'react-router-dom';
import { auth } from '../utils/firebase';
import { signOut } from "firebase/auth";
import { useSelector } from 'react-redux';
const Header = () => {
  const navigate=useNavigate();
  const user=useSelector((state)=>state.user);
    const setSignoutForm=()=>{
    signOut(auth)
    .then(() => {
      navigate("/");
    })
    .catch((error) => navigate("/errr"));
  }
  return (
    <div className="relative w-full h-20 bg-gradient-to-b from-black to-transparent">
         <img
          className=" absolute w-44 my-5 mx-40 z-10 "
          src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-03-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
          alt="Netflix Logo"
        />
       {user && (
         <div className="flex items-end justify-end inset-0 absolute">
           <img className="w-10 mx-3 mb-5" src={user.photoURL} alt='User_imgage'/>
           <button className='bg-red-600 text-white px-5 py-2 rounded-md  text-xl mx-5 mb-5'  onClick={() => setSignoutForm()}>Sign out</button>
         </div>
       )}
        </div>
  )
}

export default Header
