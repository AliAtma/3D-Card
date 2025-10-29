import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import OnePiece from '../img/One_Piece.jpg'
import { useParams } from 'react-router-dom'
import CinemaSeatBooking from '../components/CinemaSeatBooking'

const Info = () => {
    const[items, setItem] = useState([])
    const{productId} = useParams()
    const{name} = useParams()

    useEffect(() => {
        axios.get(`http://localhost:3001/getItems/${productId}`)
        .then(response => setItem(response.data))
        .catch(err => console.log('hata:', err))
    }, [])

return (
        <div className='w-full pt-30 pl-10 bg-[#b1a29d] h-screen'>
            {items.map((item) => (
            <React.Fragment key={item._id}>
            <div className='flex flex-col items-start'>
                <h1 className='ml-5 font-mono text-3xl mb-4'>{item.name}</h1>
                <div className='flex flex-row items-start'>
                    <img className='border-[2px] rounded-[20px] w-220 h-120 border-gray-800 mr-8' src={item.image} />
                    <div className='flex flex-col justify-start'>
                        <p className='ml-10 text-gray-800 font-mono text-xl pb-2'>Subject</p>
                        <p className='text-lg mx-8 px-8 py-4 border-2 border-gray-800 rounded-[10px]'>{item.info}</p>
                    </div>
                </div>
            </div>
            <CinemaSeatBooking
                layout={{
                    rows:8,
                    seatsPerRow:12,
                    aislePosition: 5,
                }}
                seatTypes={{
                    regular: { name: "Regular", price: 150, rows: [0,1,2]},
                    premium: { name: "Premium", price: 250, rows: [3,4,5]},
                    vip: { name: "VIP", price: 350, rows: [6,7]},
                }}
                onBookingComplete={(booking) => console.log(booking)}
            />
            </React.Fragment>
            ))}
        </div>
    )
}

export default Info