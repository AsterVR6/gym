import React, { useEffect, useState } from 'react'
import "./Member.css"
import { Link } from 'react-router-dom'
import backArrow from "../../../assets/backArrow.png"
import search from "../../../assets/search_icon.png"
import Membercard from '../../MemberCard/Membercard'
import Modal from '../../Modal/Modal'
import AddMember from '../../AddMember/AddMember'
import AddMemberShip from '../../AddMemberShip/AddMemberShip'

const Member = () => {
    const [addMemberShip, setAddMemberShip] = useState(false)
    const [addMember, setAddMember] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)

    const [startForm, setStartForm] = useState(0)
    const [endTo, setEndTo] = useState(9)
    const [totalData, setTotalData] = useState(0)
    const [limit] = useState(9)
    const [noofPages, setNoofPages] = useState(0)

    useEffect(() => {
        fethData();
    }, [])

    const fethData = async () => {
        let totalData = 52
        setTotalData(totalData);

        let extraPage = totalData % limit === 0 ? 0 : 1;
        let totalpage = parseInt(totalData / limit) + extraPage;
        setNoofPages(totalpage);

        if (totalData === 0) {
            setStartForm(-1)
            setEndTo(0)
        } else if (totalData < 10) {
            setStartForm(0)
            setEndTo(totalData)
        }
    }

    // ✅ toggle helpers
    const handleMembership = () => setAddMemberShip(prev => !prev)
    const handleMember = () => setAddMember(prev => !prev)

    const handleprev = () => {
        if (currentPage !== 1) {
            let currpage = currentPage - 1;
            setCurrentPage(currpage);
            var from = (currpage - 1) * 9;
            var to = (currpage * 9)
            setStartForm(from)
            setEndTo(to)
        }
    }

    const handlenext = () => {
        if (currentPage !== noofPages) {
            let currPage = currentPage + 1;
            setCurrentPage(currPage)
            var from = (currPage - 1) * 9;
            var to = (currPage * 9)
            if (to > totalData) {
                to = totalData
            }
            setStartForm(from)
            setEndTo(to)
        }
    }

    return (
        <div className="membersmain">
            <div className='members'>
                <div className="memberbutton">
                    <button onClick={handleMember}>Add member</button>
                </div>
                <div className="memberbutton">
                    <button onClick={handleMembership}>Membership</button>
                </div>
            </div>

            <div className="backbutton">
                <img src={backArrow} alt="" />
                <Link to={"/dashboard"}><p>Back to dashboard</p></Link>
            </div>

            <div className="memberinput">
                <input type="text" placeholder='Search name or mob.' />
                <img src={search} alt="" />
            </div>

            <div className="totalmembers">
                <div className="total">
                    <p>Total Members</p>
                </div>
                <div className="noofmembers">
                    <p>{startForm + 1}-{endTo} of {totalData} members</p>

                    <button
                        className={`${currentPage === 1 ? `active` : ""}`}
                        onClick={handleprev}
                    >
                        Back
                    </button>
                    <button
                        className={`${currentPage === noofPages ? `active` : ""}`}
                        onClick={handlenext}
                    >
                        Next
                    </button>
                </div>
            </div>

            <div className="maincard">
                <Membercard />
                <Membercard />
                <Membercard />
                <Membercard />
                <Membercard />
                <Membercard />
                <Membercard />
                <Membercard />
                <Membercard />
            </div>

            {addMemberShip && (
                <Modal
                    header="Membership"
                    onClose={() => setAddMemberShip(false)}
                >
                    <AddMemberShip />
                </Modal>
            )}

            {addMember && (
                <AddMember onClose={() => setAddMember(false)} />
            )}
        </div>
    )
}

export default Member
