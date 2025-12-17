import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import bgImage from '../assets/bg-image.jpg'
import Input from '../components/input';

const Signup = () => {

  const [fullName, setfullName] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState(null);

const navigate = useNavigate();

   
  return (
    <div className='h-screen w-full relative flex items-center justify-center overflow-hidden'>
      <img src={bgImage} alt="Blurred gradient background with darkened overlay for money manager signup page" className="absolute inset-0 w-full h-full object-cover filter " />
      <div className="relative z-10 w-full max-w-lg px-6">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-auto">
          <h3 className="text-2xl font-semibold text-black text-center mb-2">
            Create an Account
          </h3>

          <p className="text-sm text-slate-700 text-center mb-8">
            Start tracking your spendings by joining with us.
          </p>

          <form className="space-y-4">
            <div className="flex justify-center mb-6">
              {/* Profile image */}
            </div>

            
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
              <Input
              value={fullName}
              onChange={(e) => setfullName(e.target.value)}
              label="Full Name"
              placeholder="Enter your full name"
              type="text"
              />
              <Input
              value={email}
              onChange={(e) => setemail(e.target.value)}
              label="Email"
              placeholder="Enter your email"
              type="email"
              />
              <Input
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              label="Password"
              placeholder="Enter your password"
              type="password"
              />

            </div>
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}
          </form>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors mt-4" type='submit'>
            Sign Up
          </button>

          <p className="text-sm text-slate-700 text-center mt-4">
            Already have an account? 
            <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
