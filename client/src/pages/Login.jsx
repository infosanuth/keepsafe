import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo.svg'
import toast from 'react-hot-toast'

const Login = ({ mode = "login" }) => {

  const isRegister = mode === "register";
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const registerUser = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: "Registration successful!" };
  };

  const loginUser = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: "Login successful!", token: "dummy-token" };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = isRegister
        ? await registerUser(form)
        : await loginUser(form);

      toast.success(response.message);

      if (isRegister) {
        navigate("/login");
      } else {
        localStorage.setItem("token", response.token);
        navigate("/dashboard");
      }

    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen text-zinc-900 flex flex-col md:flex-row'>
      {/* Hero Section (Left) */}
      <div className='md:w-1/2 p-8 md:p-12 lg:p-16 bg-linear-to-br from-orange-50 via-zinc-100 to-red-50 border-b md:border-b-0 md:border-r border-zinc-200 flex flex-col justify-between relative overflow-hidden'>
        <div className='absolute inset-0 bg-[url("pattern.svg")]'></div>
        <div className='relative z-10 flex items-center gap-3'>
          <img src={logo} alt="Keepsafe Logo" className='max-h-16' />
          <span className='text-4xl font-medium text-zinc-900'>Keepsafe</span>
        </div>
        <div className='relative z-10 my-12 space-y-6'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl tracking-tight text-zinc-900 leading-tight'>Secure, Simple & Fast <br /> <span>Cloud Storage.</span></h2>
          <p className='text-sm md:text-base text-zinc-600 max-w-md leading-relaxed'>Store your files securely, organize into folders, share with persmissions and access anywhere.</p>
        </div>
        <div className='relative z-10 text-sm text-zinc-500'>@ 2027 Keepsafe. All rights reserved.</div>
      </div>

      {/* Login Form (Right) */}
      <div className='md:w-1/2 p-8 md:p-12 lg:p-16 flex items-center justify-center bg-white'>
        <div className='w-full max-w-md space-y-7 animate-fade-in'>

          {/* Heading */}
          <div className='space-y-2'>
            <h3 className='text-2xl font-semibold text-zinc-900'>{isRegister ? "Create an account" : "Welcome back"}</h3>
            <p className='text-sm text-zinc-500'>
              {isRegister
                ? "Enter your details below to get started with 2 GB free storage."
                : "Enter your credentials to access your Drive."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className='space-y-5'>

            {/* Full Name - Register Only */}
            {isRegister && (
              <div className='space-y-2'>
                <label className='text-sm font-medium text-zinc-700'>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  required
                  className='w-full px-4 py-3 text-sm rounded-lg border border-zinc-200 bg-white outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
                />
              </div>
            )}

            {/* Email */}
            <div className='space-y-2'>
              <label className='text-sm font-medium text-zinc-700'>
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                required
                className='w-full px-4 py-3 text-sm rounded-lg border border-zinc-200 bg-white outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
              />
            </div>

            {/* Password */}
            <div className='space-y-2'>
              <div className='flex items-center justify-between'>
                <label className='text-sm font-medium text-zinc-700'>
                  Password
                </label>

                {!isRegister && (
                  <button
                    type="button"
                    className='text-xs font-medium text-orange-600 hover:text-orange-700'
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
                required
                minLength={8}
                className='w-full px-4 py-3 text-sm rounded-lg border border-zinc-200 bg-white outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
              />
            </div>

            {/* Remember Me - Login Only */}
            {!isRegister && (
              <div className='flex items-center gap-2'>
                <input
                  type="checkbox"
                  id="remember"
                  className='w-4 h-4 accent-orange-600 rounded'
                />
                <label htmlFor="remember" className='text-sm text-zinc-600'>
                  Remember me
                </label>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className='w-full py-3 px-4 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed'
            >
              {isLoading
                ? "Please wait..."
                : isRegister
                  ? "Create Account"
                  : "Sign In"}
            </button>

          </form>

          {/* Login / Register Switch */}
          <div className='text-center text-sm text-zinc-500'>
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => navigate(isRegister ? "/login" : "/register")}
              className='ml-1 font-semibold text-orange-600 hover:text-orange-700 transition'
            >
              {isRegister ? "Sign in" : "Create account"}
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Login
