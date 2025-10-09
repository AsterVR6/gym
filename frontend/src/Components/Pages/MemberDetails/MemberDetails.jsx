import React, { useState } from 'react'
import "./MemberDetails.css"
import gym12 from '../../../assets/gym2.jpg'
import Switch from "react-switch"

const MemberDetails = () => {
    const [renew, setRenew] = useState(false)
    const [status, setStatus] = useState("pending");
    const handleSwitchButton = () => {
        let statuss = status === "Active" ? "pending" : "Active"
        setStatus(statuss)
    }
    return (
        <>
            <div className="daitels">
                <div className="detailsup">
                    <button>Go Back</button>
                </div>
                <div className="detailsmain">
                    <div className="leftpanel">
                        <img src={gym12} alt="" />
                    </div>
                    <div className="rightpanel">
                        <p>Name : Rushikesh Vaishnav</p>
                        <p>Mobile : +91 6868767767</p>
                        <p>Address : Sambhajinagar,Maharashtra,India</p>
                        <p>Joined Date : 21-06-2025</p>
                        <p>Next Bill Date : 27-06-2025</p>
                        <h4>Status{" "}<Switch onColor="#49527dff" checked={status === "Active"} onChange={handleSwitchButton} /></h4>

                        <button onClick={() => setRenew(prev => !prev)} className={`${renew && status === 'Active' ? 'activated' : null}`}>Renew</button>
                        {
                            renew && status === "Active" ? (<div className="renew">
                                <p>MemberShip</p>
                                <select name="" id="">
                                    <option >1 month membership</option>
                                    <option >2 month membership</option>
                                </select>
                                <button>Save</button>
                            </div>) : null
                        }
                    </div>
                </div>

            </div>
        </>
    )
}

export default MemberDetails
