import React, { useEffect, useState } from 'react'
import './App.css'
import Home from './Components/Pages/Home/Home'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Dashboard from './Components/Pages/dashboard/Dashboard'
import Sidebar from './Components/Sidebar/Sidebar'
import Member from './Components/Pages/Member/Member'
import GeneralUser from './Components/GeneralUser/GeneralUser'
import MemberDetails from './Components/Pages/MemberDetails/MemberDetails'


const App = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    let isLogin = sessionStorage.getItem("isLogin")
    if (isLogin) {
      setIsLogin(true)
      // navigate("/dashboard")
    }
    else {
      setIsLogin(false)
      navigate("/")
    }
  }, [sessionStorage.getItem("isLogin")])
  return (
    <>
      <div className="app">
        {isLogin && <Sidebar />}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/member' element={<Member />} />
          <Route path='/specific/:page' element={<GeneralUser />} />
          <Route path='/member/:paidge' element={<MemberDetails />} />
        </Routes>

      </div>
    </>
  )
}

export default App
