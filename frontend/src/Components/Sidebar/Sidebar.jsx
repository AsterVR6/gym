import React, { useEffect, useState } from 'react'
import './Sidebar.css'
import gymbackground from "../../assets/gymbackground.jpg"
import dashboard from "../../assets/dashboard.png"
import member from "../../assets/member.png"
import logout from "../../assets/logout.png"
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Sidebar = () => {
    const [greetings, setGreetings] = useState("")
    const location = useLocation();
    const navigate = useNavigate();

    const greetingShow = () => {
        const currentHour = new Date().getHours();
        if (currentHour > 12) {
            setGreetings("Good Morning 🌞")
        } else if (currentHour > 13) {
            setGreetings("Good Afternoon ☀️")
        } else if (currentHour > 17) {
            setGreetings("Good Evening 🌝")
        } else {
            setGreetings("Good Night 🌜")
        }
    }
    useEffect(() => {
        greetingShow()
    }, [])

    const handleLogOut = async () => {
        sessionStorage.clear();
        navigate("/")
    }

    return (
        <div className='sidebarmain'>
            <div className="sidebarh2">
                <h2>Power Zone</h2>
            </div>
            <div className='sidebar'>
                <div className="siderbarimage">
                    <img src={gymbackground} alt="" />
                </div>
                <div className="sidebarheading">
                    <h4>{greetings}</h4>
                    <p>admin</p>
                </div>
            </div>
            <p className='strength'>Increse your strength</p>

            <hr className='hr' />

            <div className="sidebarbuttons">
                <div className="imges">
                    <img src={dashboard} alt="" />
                    <Link to={"/dashboard"} ><button className={`${location.pathname === '/dashboard' ? 'actives' : null}`}>Dashboard</button></Link>
                </div>
                <div className="imges">
                    <img src={member} alt="" />
                    <Link to={"/member"} ><button className={`${location.pathname === '/member' ? 'actives' : null}`}>Member</button></Link>
                </div>
                <div className="imges">
                    <img src={logout} alt="" />
                    <button onClick={() => handleLogOut()}>Logout</button>
                </div>


            </div>
            <div className="paragraph">
                <p>"Step inside and kill your limits. Break bones of excuses, shatter weakness, bleed for strength, and rise an unbreakable beast."</p>
            </div>

        </div>
    )
}

export default Sidebar
