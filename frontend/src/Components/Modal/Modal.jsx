import React from 'react'
import './Modal.css'
import close from '../../assets/close.png'

const Modal = ({ header, onClose, children }) => {
    return (
        <div className="modal">
            <div className="header">
                <h1>{header}</h1>
                <img onClick={onClose} src={close} alt="close" />
            </div>

            <div className="modldata">
                {children}
            </div>
        </div>
    )
}

export default Modal
