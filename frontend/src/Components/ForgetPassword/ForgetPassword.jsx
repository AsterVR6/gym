import React, { useState } from 'react'
import './ForgetPassword.css'
import Loader from "../Loader/Loader"
import axios from "axios"
import { toast, ToastContainer } from 'react-toastify'

const ForgetPassword = () => {
    const [emailSubmit, setEmailSubmit] = useState(false)
    const [otpvalidate, setOtpValidate] = useState(false)
    const [contentvalue, setContentValue] = useState("Continue")
    const [loader, setLoader] = useState(false)
    const [inputField, setInputField] = useState({ email: "", otp: "", newPassword: "" })



    const sendOtp = async () => {
        setLoader(true);
        await axios.post("http://localhost:4000/auth/resetpassword/sendOtp", { email: inputField.email }).then((response) => {
            setEmailSubmit(true)
            setContentValue("Continue")
            toast.success(response.data.message)
            setLoader(false)
        }).catch((err) => {
            console.log(err)
            toast.error("some technical issue while sending email")
            setLoader(false)
        })
    }
    const verifyOtp = async () => {
        setLoader(true);
        await axios.post("http://localhost:4000/auth/resetpassword/checkOtp", { email: inputField.email, otp: inputField.otp }).then((response) => {
            setOtpValidate(true)
            setContentValue("Forgot Password")
            toast.success(response.data.message)
            setLoader(false)
        }).catch((err) => {
            console.log(err)
            toast.error("some technical issue while sending email")
            setLoader(false)
        })
    }
    const changePassword = async () => {
        if (!inputField.email || !inputField.newPassword) {
            toast.error("Please enter email and new password");
            return;
        }
        setLoader(true);
        await axios.post("http://localhost:4000/auth/reset-Password", {
            email: inputField.email,
            newPassword: inputField.newPassword
        })
            .then((response) => {
                toast.success(response.data.message);
                setLoader(false);
            })
            .catch((err) => {
                console.log(err);
                toast.error(err.response?.data?.error || "Some technical issue");
                setLoader(false);
            });
    };

    const handleSbmit = () => {
        if (!emailSubmit) {
            sendOtp();
        } else if (emailSubmit && !otpvalidate) {
            verifyOtp();
        } else {
            changePassword();
        }

    }
    const handleOnChange = (event, name) => {
        setInputField({ ...inputField, [name]: event.target.value })
    }

    return (
        <>
            <div>
                <div className='forgotinput'>
                    <h4>Email:</h4>
                    <input value={inputField.email} onChange={(event) => handleOnChange(event, "email")} type="text" placeholder='Enter Email' required />
                </div>
                {emailSubmit && <div className='forgotinput'>
                    <h4>Otp:</h4>
                    <input value={inputField.otp} onChange={(event) => handleOnChange(event, "otp")} type="text" placeholder='Enter otp' required />
                </div>}
                {otpvalidate && <div className='forgotinput'>
                    <h4>New Password:</h4>
                    <input value={inputField.newPassword} onChange={(event) => handleOnChange(event, "newPassword")} type="password" placeholder='Enter new passsword' required />
                </div>}
                <div className="forget">
                    <button onClick={() => { handleSbmit() }}>{contentvalue}</button>
                </div>
                {
                    loader && <Loader />
                }
                <ToastContainer />
            </div>
        </>
    )
}

export default ForgetPassword
