import React from 'react'

const Modal = ({isVisible, onClose, children}) => {
    if(!isVisible) return null;

    const handleClose = (e) => {
        if(e.target.id === 'wrapper') onClose();
    }
  return (
    <div className='fixed inset-0 backdrop:opacity-20 backdrop-blur-sm flex justify-center items-center z-10' id='wrapper' onClick={handleClose}> 
        <div>
            <div className='w-[600px] flex flex-col'>
                <button className='text-white  text-xl place-self-end hover:bg-red-600 p-0.5 rounded-[5px]' onClick={() => onClose()}>X</button>
                <div className='bg-gray-800 p-2 rounded border-[2px] border-amber-50'>{children}</div>
            </div>
        </div>
    </div>
  )
}

export default Modal