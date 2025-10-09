import React from 'react'
import './MemberCard.css'
import gym1 from '../../assets/gym1.jpg'
import { Link } from 'react-router-dom'


const Membercard = () => {
    return (
        <>
            <div className="maincard">
                <Link to={"/member/123"}>
                    <div className='cards'>
                        <img src={gym1} alt="" />
                        <p>Shubham Kumar</p>
                        <p>+91 7028770173</p>
                        <p>Next Bill Date : 31-12-2025</p>
                    </div>

                </Link>

            </div>
        </>
    )
}

export default Membercard
