import React from 'react'
import { Toaster } from 'react-hot-toast'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import KeepSafe from "./pages/keepsafe";

const App = () => {
  return (
    <>
      <Toaster />

      <Routes>
        <Route path="/login" element={<Login mode="login"/>}/>
        <Route path="/register" element={<Login mode="register"/>}/>

        <Route path="/" element={<KeepSafe/>}/>

        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </>
  )
}

export default App
