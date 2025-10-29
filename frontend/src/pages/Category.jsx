import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const Category = ({search}) => {

    const[items, setItems] = useState([])
    const { category } = useParams()
    const [isFlipped, setIsFlipped] = useState({})
    
    const handleFlip = (_id) => {
        setIsFlipped(prev => ({...prev, [_id]: !prev[_id]}))
    }
    
  
    useEffect(() => {
        axios.get('http://localhost:3001/getItem')
        .then(response => setItems(response.data))
        .catch(error => console.error('Hata:', error))
    }, [])

    const filteredItems = items.filter(item => item.category && item.category.some(cat => cat.toLowerCase() === category.toLowerCase()));

  return (
    <div className='grid grid-cols-5 w-full px-40 bg-[#b1a29d] h-screen'>
        {filteredItems.filter(item => item.name.toLowerCase().includes(search.toLowerCase())).map((item) => (
        <div key={item._id}  onClick={() => handleFlip(item._id)} className='flex items-center justify-center mb-8 [perspective:1000px]'>
            <div  className={`relative bg-[#26255c] rounded-[30px] border-[2px] border-white px-[30px] py-[14px] shadow-xl transition-all duration-500 [transform-style:preserve-3d] cursor-pointer ${isFlipped[item._id] ? '[transform:rotateY(180deg)]' : ' '}`}>
                <div className='flex justify-center'>
                    <img className='h-56 w-38 rounded-[30px] mb-1' src={item.image} alt={item.image}></img>
                </div>
                <h1 className='flex justify-center text-3xl mb-1 font-bold text-white'>{item.name}</h1>
                <p className='max-w-[300px] mb-2 text-white'>{item.category && item.category.join(', ')}</p>
                <div className='bg-[#26255c] rounded-[30px] border-[2px] border-white px-[30px] py-[14px] absolute inset-0 text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]' >
                    <h1 className='font-semibold'>Details</h1>
                    <p>{item.info}</p>
                    <button className='absolute right-0 bottom-0 size-16 pr-4'>More</button>
                </div>
            </div>
        </div>
        ))}
    </div>
  )
}

export default Category