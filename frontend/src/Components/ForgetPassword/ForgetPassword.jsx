import React, { useState } from 'react'
import './ForgetPassword.css'

const ForgetPassword = () => {
    const [emailSubmit, setEmailSubmit] = useState(false)
    const [otpvalidate, setOtpValidate] = useState(false)
    const [contentvalue, setContentValue] = useState("Continue")

    const [inputField, setInputField] = useState({ email: "", otp: "", newPassword: "" })

    const handleSbmit = () => {
        if (!emailSubmit) {
            setEmailSubmit(true)
            setContentValue("Continue")
        } else if (emailSubmit && !otpvalidate) {
            setOtpValidate(true)
            setContentValue("Forgot Password")

        }

    }
    const handleOnChange = (event, name) => {
        setInputField({ ...inputField, [name]: event.target.value })
        console.log(inputField)
    }

    return (
        <>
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
        </>
    )
}

export default ForgetPassword
