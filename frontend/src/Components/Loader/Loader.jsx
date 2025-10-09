import React from 'react'
import "./Loader.css"
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box';


const Loader = () => {
    return (

        <>
            <div className="loader">
                <Box>
                    <CircularProgress size="5em" sx={{ color: "white" }} />
                </Box>
            </div>
        </>
    )
}

export default Loader
