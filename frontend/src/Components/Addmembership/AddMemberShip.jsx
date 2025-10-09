import React, { useState } from 'react'
import './AddMemberShip.css'

const AddMemberShip = () => {
    const [inputField, setInputField] = useState({ months: "", price: "" })


    const handleOnChange = (event, name) => {
        setInputField({ ...inputField, [name]: event.target.value })
        console.log(inputField)
    }

    return (
        <>
            <div className="membershipmain">
                <div className="memberss">
                    <div className="memberup">
                        <div className="card">
                            <p>1 Month Membership</p>
                            <p>Rs 1000</p>
                        </div>
                        <div className="card">
                            <p>2 Month Membership</p>
                            <p>Rs 2000</p>
                        </div>
                        <div className="card">
                            <p>3 Month Membership</p>
                            <p>Rs 3000</p>
                        </div>
                        <div className="card">
                            <p>4 Month Membership</p>
                            <p>Rs 4000</p>
                        </div>
                        <div className="card">
                            <p>1 Month Membership</p>
                            <p>Rs 5000</p>
                        </div>
                    </div>

                </div>
                <hr />
                <div className="memberdown">
                    <div className='addinput'>
                        <input value={inputField.months} onChange={(event) => handleOnChange(event, "months")} type="text" placeholder='Add No. Of Months' />
                    </div>
                    <div className="prices">
                        <input value={inputField.price} onChange={(event) => handleOnChange(event, "price")} type="number" placeholder='price' />
                    </div>
                    <div className="buttons">
                        <button>Add +</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AddMemberShip
