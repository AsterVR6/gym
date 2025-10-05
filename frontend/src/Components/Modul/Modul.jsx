import React, { useState } from 'react'
import './Modul.css'
import close from '../../assets/close.png'
import ForgetPassword from '../ForgetPassword/ForgetPassword'

const Modul = ({ closeIcon, header, }) => {

    return (
        <>
            <div className="modul">
                <div className="header">
                    <h1>{header}</h1>
                    <img onClick={() => { closeIcon() }} src={close} alt="" />
                </div>
                <ForgetPassword />

            </div>
        </>
    )
}

export default Modul
