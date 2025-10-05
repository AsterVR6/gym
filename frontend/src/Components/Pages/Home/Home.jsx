import React from 'react'
import "./Home.css"
import Login from '../../Login/Login'

const Home = () => {
    return (
        <div className='home'>
            <h2>welcome to gym mangment system</h2>
            <div className='gymbackground'>
                <Login />
            </div>
        </div>
    )
}

export default Home
