import React, { useEffect, useState } from 'react'
import "./Login.css"
import loginImage from "../../assets/gym.jpg"
import Modul from '../Modul/Modul'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import ForgetPassword from '../ForgetPassword/ForgetPassword'
import { toast, ToastContainer } from "react-toastify"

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

    const handleLogin = async () => {
        await axios.post("http://localhost:4000/auth/login", loginField, { withCredencials: true }).then((response) => {
            localStorage.setItem("gymName", response.data.gym.gymName)
            localStorage.setItem("isLogin", true)
            localStorage.setItem("token", response.data.token)
            navigate("/dashboard")

        }).catch((err) => {
            const erroeMessage = err.response.data.error
            toast.error(erroeMessage)
        })

    }
    const handleSubmit = (event) => {
        event.preventDefault();
    }
    const handleOnChange = (event, name) => {
        setLoginField({ ...loginField, [name]: event.target.value })
    }
    useEffect(() => {
        if (!signuplogin) {
            setSignupLogin("Enter Your Email")
        }
    })

    const handleRegister = async () => {
        await axios.post("http://localhost:4000/auth/register", loginField).then((response) => {
            const successMessage = response.data.message;
            toast.success(successMessage)

        }).catch((err) => {
            const errorMessage = err.response.data.error
            toast.error(errorMessage)
        })
    }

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
                            <input value={loginField.email} onChange={(event) => handleOnChange(event, "email")} type="email" id='email' placeholder='Enter Your Email' />
                        </div> : <></>}

                        <div className='loginLabel'>
                            <input value={loginField.userName} onChange={(event) => handleOnChange(event, "userName")} type="text" id='email' placeholder={signuplogin} />
                        </div>

                        <div className='loginLabel'>
                            <input value={loginField.password} onChange={(event) => handleOnChange(event, "password")} type="password" id='password' placeholder='Enter Your Password' />
                        </div>

                        <div className="loginbutton">
                            {state === "sign Up" ? <button onClick={() => { handleRegister() }}>Register</button> : <button onClick={() => { handleLogin() }}>Continue</button>
                            }
                        </div>

                        {state === "sign Up" ? <p >Aleready have an account? <span onClick={() => setState("login")}>login here</span></p>
                            : <p >Create an account? <span onClick={() => setState("sign Up")}>Click here</span></p>}

                    </form>
                    <div>
                        {state === "login" ? <button className='forgotbutton' onClick={() => open(true)} >Forgot Password</button> : <></>}
                    </div>
                </div>

                {forgotPassword && <Modul header={"Forgot Password"} closeIcon={closeIcon} content={<ForgetPassword />} />}
                <ToastContainer />
                <ToastContainer successMessage:successMessage />
            </div>
        </>
    )
}

export default Login
