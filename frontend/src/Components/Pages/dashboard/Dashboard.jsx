import React, { useState } from 'react'
import './Dashboard.css'
import { Link } from 'react-router-dom'
import dashmemu from "../../../assets/dashmenu.png"
import user from "../../../assets/user.png"
import image1 from "../../../assets/members.png"
import image2 from "../../../assets/growth.png"
import image3 from "../../../assets/expire.png"
import image4 from "../../../assets/expire.png"
import image5 from "../../../assets/expire.png"
import image6 from "../../../assets/expired.png"



const Dashboard = () => {

    const [dashbord, setDashbord] = useState(false)

    const handleCkickMenu = (value) => {
        sessionStorage.setItem('func', value)
    }
    return (
        <>
            <div className='dashboard'>
                <div className='dashboardHeading'>
                    <div className="dashbordimg1">
                        <img onClick={() => { setDashbord(prev => !prev) }} src={dashmemu} alt="" />
                    </div>

                    <div className="dashbordimg1">
                        <img src={user} alt="" />
                    </div>
                </div>
                {
                    dashbord && <div className="dashheading">
                        <p>hi welcome to our gym managment system</p>
                        <p>feel free to ask any question</p>
                    </div>
                }
                <div className="dashboardlayout">
                    <Link to={"/member"}> <div className="dashdata">
                        <hr className='hrtag' />
                        <img src={image1} alt="" />
                        <p>Joined Members</p>
                    </div></Link>
                    <Link to={'/specific/Monthly'} onClick={() => handleCkickMenu('monthlyJoined')}>
                        <div className="dashdata">
                            <hr className='hrtag' />
                            <img src={image2} alt="" />
                            <p>Monthly Members</p>
                        </div>
                    </Link>
                    <Link to={'/specific/Expiring within 3 days'} onClick={() => handleCkickMenu('Threedaysexpire')}>
                        <div className="dashdata">
                            <hr className='hrtag' />
                            <img src={image3} alt="" />
                            <p>Expiring within 3 days</p>
                        </div>
                    </Link>
                    <Link to={'/specific/Expiring within 4-7 days'} onClick={() => handleCkickMenu('fourtosevendaysexpire')}>
                        <div className="dashdata">
                            <hr className='hrtag' />
                            <img src={image4} alt="" />
                            <p>Expiring within 4-7 days</p>
                        </div>
                    </Link>
                    <Link to={'/specific/Expired'} onClick={() => handleCkickMenu('Expired')}>
                        <div className="dashdata">
                            <hr className='hrtag' />
                            <img src={image5} alt="" />
                            <p>Expired</p>
                        </div>
                    </Link>
                    <Link to={'/specific/Inactive Members'} onClick={() => handleCkickMenu('InactiveMembers')}>
                        <div className="dashdata">
                            <hr className='hrtag' />
                            <img src={image6} alt="" />
                            <p>Inactive Members</p>
                        </div>
                    </Link>
                </div>

            </div>
        </>
    )
}

export default Dashboard
