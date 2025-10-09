import React, { useState } from 'react'
import './AddMember.css'
import close from '../../assets/close.png'
import fileimage from '../../assets/fileimage.jpg'
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import axios from 'axios'


const AddMember = ({ onClose }) => {

    const [inputField, setInputField] = useState({ name: "", mobile: "", address: "", profilepic: { fileimage }, joindate: "" })
    const [loaderImage, setImageLoader] = useState(false)

    const handleOnChange = (event, name) => {
        setInputField({ ...inputField, [name]: event.target.value })
        console.log(inputField)
    }

    const uploadImage = async (event) => {
        setImageLoader(true)
        console.log('Image Uploading')
        const files = event.target.files;
        const data = new FormData();

        data.append("file", files[0]);

        data.append('upload_preset', 'gym-mnagment')
        try {
            const response = await axios.post("http://api.cloudinary.com/v1_1/dwub3oprz/image/upload", data)
            console.log(response)
            const imageUrl = response.data.url;
            setImageLoader(false)
            setInputField({ ...inputField, ['profilepic']: imageUrl })

        } catch (err) {
            console.log(err)
        }
    }

    return (
        <>
            <div className="addmembermain">
                <div className="headigs">
                    <h2>Add New Member</h2>
                    <img onClick={onClose} src={close} alt="close" />
                </div>
                <div className='addmembers'>
                    <input value={inputField.name} onChange={(event) => handleOnChange(event, "name")} type="text" placeholder='Name of Joinee' />
                    <input value={inputField.mobile} onChange={(event) => handleOnChange(event, "mobile")} type="number" placeholder='Mobile No.' />
                </div>
                <div className="addmembers">
                    <input value={inputField.address} onChange={(event) => handleOnChange(event, "address")} type="text" placeholder='Address' />
                    <input value={inputField.joindate} onChange={(event) => handleOnChange(event, "joindate")} type="date" placeholder='dd-mm-yyyy' />
                </div>
                <div className="addmembers">
                    <select name="" id="">
                        <option >1 month membership</option>
                        <option >2 month membership</option>
                    </select>
                    <input value={inputField.joindate} onChange={(e) => uploadImage(e)} type="file" placeholder='No file chosen' />

                </div>

                <div className='imgbutton'>
                    <img src={inputField.profilepic} alt="" />

                    <button>Register</button>
                </div>
                {
                    loaderImage && <Box sx={{ width: '40%' }}>
                        <LinearProgress />
                    </Box>
                }
            </div>
        </>
    )
}

export default AddMember
