import React, { useEffect, useState } from 'react'
import "./Login.css"
import loginImage from "../../assets/gym.jpg"
import Modul from '../Modul/Modul'
import { useNavigate } from 'react-router-dom'
import ForgetPassword from '../ForgetPassword/ForgetPassword'

const Login = () => {
    // gym-mnagment
    const [signuplogin, setSignupLogin] = useState("Enter your UserName")


    const [loginField, setLoginField] = useState({
        "email": "",
        "userName": "",
        "password": ""
    })

    const [state, setState] = useState("login")
    const [forgotPassword, setForgotPssword] = useState(false);
    const navigate = useNavigate();
    const closeIcon = () => {
        setForgotPssword(false)
    }
    const open = () => {
        setForgotPssword(true)
    }

    const handleLogin = () => {
        sessionStorage.setItem("isLogin", true);
        navigate("/dashboard")
    }
    const handleSubmit = (event) => {
        event.preventDefault();
    }
    const handleOnChange = (event, name) => {
        setLoginField({ ...loginField, [name]: event.target.value })
        console.log(loginField)
    }
    useEffect(() => {
        if (!signuplogin) {
            setSignupLogin("Enter Your Email")
        }
    })

    return (
        <>
            <div className="login-main" >
                <div className='login-image'>
                    <img src={loginImage} alt="" />
                </div>
                <div className="login">

                    <form onSubmit={handleSubmit} className='forms'>
                        <h1>{state}</h1>
                        {state === "sign Up" ? <div className='loginLabel'>
                            <input value={loginField.userName} onChange={(event) => handleOnChange(event, "email")} type="email" id='username' placeholder='Enter Your Email' />
                        </div> : <></>}

                        <div className='loginLabel'>
                            <input value={loginField.userName} onChange={(event) => handleOnChange(event, "userName")} type="text" id='email' placeholder={signuplogin} />
                        </div>

                        <div className='loginLabel'>
                            <input value={loginField.password} onChange={(event) => handleOnChange(event, "password")} type="text" id='password' placeholder='Enter Your Password' />
                        </div>

                        <div className="loginbutton">
                            <button onClick={() => { handleLogin() }}>Continue</button>
                        </div>

                        {state === "sign Up" ? <p >Aleready have an account? <span onClick={() => setState("login")}>login here</span></p>
                            : <p >Create an account? <span onClick={() => setState("sign Up")}>Click here</span></p>}

                    </form>
                    <div>
                        {state === "login" ? <button className='forgotbutton' onClick={() => open(true)} >Forgot Password</button> : <></>}
                    </div>
                </div>

                {forgotPassword && <Modul header={"Forgot Password"} closeIcon={closeIcon} content={<ForgetPassword />} />}
            </div>
        </>
    )
}

export default Login
