import React, { useEffect, useState } from 'react'
import './GeneralUser.css'
import { Link } from 'react-router-dom'

import Membercard from '../MemberCard/Membercard'

const GeneralUser = () => {
    const [header, setHeader] = useState("")

    useEffect(() => {
        const func = sessionStorage.getItem("func")
        functionCall(func)
    }, [])
    const functionCall = async (func) => {
        switch (func) {
            case "monthlyJoined":
                setHeader("Monthly Joined Member")
                break;
            case "threeDayExpire":
                setHeader("Expiring within 3 days")
                break;
            case "fourtosevendaysexpire":
                setHeader("Expiring within 4-7 days")
                break;
            case "Expired":
                setHeader("Expired")
                break;
            case "monthlyjoined":
                setHeader("Monthly Joined Member")
                break;
            case "InactiveMembers":
                setHeader("Inactive Members")
                break;


        }
    }
    return (
        <>
            <div className="generaluser">
                <div className="generaltop">
                    <Link to={"/dashboard"}>
                        <button>Back To Dashboard</button>
                    </Link>
                </div>
                <div className="headd">
                    <h3>{header}</h3>
                </div>
                <div className='membercard'>
                    <Membercard />
                    <Membercard />
                    <Membercard />
                    <Membercard />
                </div>

            </div>
        </>
    )
}

export default GeneralUser
