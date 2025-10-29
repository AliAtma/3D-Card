import React, { useState } from 'react'
import {AiOutlineSearch} from 'react-icons/ai'
import { Link } from 'react-router-dom';

const Navbar = ({ search, setSearch }) => {

    const [menu,setMenu] = useState("main");

  return (
    <nav className='flex justify-around bg-gray-800 fixed w-full z-1 top-0 left-0'>
        <div className='flex  w-300 px-6 py-6'>
            <div className='flex '>
                <a className=' font-semibold hover:text-blue-600 font-mono '>
                    <i className='text-2xl text-white fa-solid fa-umbrella-beach pr-3'>
                        Cinema
                    </i>
                </a>
            </div>
            <ul className='flex self-center ml-75 space-x-18 font-mono fa-solid fa-umbrella-beach pr-3'>
                <li className='hover:text-blue-600 text-white' onChange={() => {setMenu("home")}}><Link to='/' style={{textDecoration: 'none'}}>Home</Link>{menu==="shop"?<hr/>:<></>}</li>
                <li className='hover:text-blue-600 text-white' onChange={() => {setMenu("korku")}}><Link to='/korku' style={{textDecoration: 'none'}}>Korku</Link>{menu==="korku"?<hr/>:<></>}</li>
                <li className='hover:text-blue-600 text-white' onChange={() => {setMenu("drama")}}><Link to='/drama' style={{textDecoration: 'none'}}>Drama</Link>{menu==="drama"?<hr/>:<></>}</li>
                <li className='hover:text-blue-600 text-white' onChange={() => {setMenu("romantik")}}><Link to='/romantik' style={{textDecoration: 'none'}}>Romantik</Link>{menu==="romantik"?<hr/>:<></>}</li>
                <li className='hover:text-blue-600 text-white' onChange={() => {setMenu("bilim-kurgu")}}><Link to='/bilim-kurgu' style={{textDecoration: 'none'}}>Bilim Kurgu</Link>{menu==="bilim-kurgu"?<hr/>:<></>}</li>
                <li className='hover:text-blue-600 text-white' onChange={() => {setMenu("aksiyon")}}><Link to='/aksiyon' style={{textDecoration: 'none'}}>Aksiyon</Link>{menu==="aksiyon"?<hr/>:<></>}</li>
            </ul>
        </div>
        <div className='relative py-5 w-50 h-5'>
            <input value={search} onChange={e => setSearch(e.target.value)} type='search' placeholder='Search...' className='bg-amber-50 w-full px-5 py-2 rounded-full focus:outline-none'></input>
            <button className='absolute right-0 top-0 mt-6 mr-1 bg-gray-800 text-white p-2 rounded-full hover:bg-black'>
                <AiOutlineSearch/>
            </button>
        </div>
    </nav>
  )
}

export default Navbar