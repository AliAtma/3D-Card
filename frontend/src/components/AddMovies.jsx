import React, { Fragment, useEffect, useState } from 'react'
import Modal from '../components/Modal.jsx'
import { useParams } from 'react-router-dom'
import Select from 'react-select'
import axios from 'axios'

const AddMovies = () => {
    const[showModal, setShowModal] = useState(false)
    const{ productId } = useParams()
    const[name, setName] = useState()
    const[category, setCategory] = useState([])
    const[info, setInfo] = useState()
    const[image, setImage] = useState()

    const options = [
        {value: "Korku", label: "Korku"},
        {value: "Aksiyon", label: "Aksiyon"},
        {value: "Gerilim", label: "Gerilim"},
        {value: "Romantik", label: "Romantik"},
        {value: "Drama", label: "Drama"},
        {value: "Bilim Kurgu", label: "Bilim Kurgu"},
    ]


    const handleChange = (selectedOptions) => {
        const values = selectedOptions ? selectedOptions.map(opt => opt.value) : []
        setCategory(values)
        console.log("Seçilen kategori:", values)
    }

    const MovieAdd = () => {
        axios.post('http://localhost:3001/addItem', {name, category, info, image})
        .then(result=> console.log(result))
        .catch(err => console.log(err))
    }
  return (
    <Fragment>
        <div className='bg-[#b1a29d]  flex justify-end pt-27'>
            <button className='text-white bg-gray-800 hover:bg-blue-800 focus:outline-none font-medium text-sm rounded-lg px-5 py-2.5 text-center mr-5' onClick={() => setShowModal(true)}>
                Add
            </button>
        </div>
        <Modal isVisible={showModal} onClose={() => setShowModal(false)}>
            <div className='m-3'>
                <h3 className=' mb-2 text-xl font-medium text-white'>
                    Add for movies info 
                </h3>
                <form className='space-y-6'>
                    <div>
                        <label className='ml-2 text-sm font-medium text-white'>
                            Movie Name
                        </label>
                        <input placeholder="Movie Name" className='mb-2 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'  onChange={(e) => setName(e.target.value)}>
                        
                        </input>
                        <label className='ml-2 text-sm font-medium text-white'>
                            Movie Image
                        </label>
                        <input placeholder="Movie Image" className='mb-2 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5' onChange={(e) => setImage(e.target.value)}>
                        
                        </input>
                        <label  className='ml-2 text-sm font-medium text-white'>
                            Categories
                        </label>
                        <Select className='mb-2 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full'
                            options={options} value={options.filter(o => category.includes(o.value))} isMulti={true} 
                            onChange={handleChange}
                        />
                        <label className='ml-2 text-sm font-medium text-white'>
                            İnformation
                        </label>
                        <textarea placeholder='İnfo' className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-2 py-2 h-20 text-left' onChange={(e) => setInfo(e.target.value)} >
                        
                        </textarea>
                    </div>
                    <div className='flex justify-end'>
                        <button type='button' className='h-10 w-15 rounded-[10px] bg-gray-600 border-2 text-white hover:bg-blue-600' onClick={MovieAdd}>Add</button>
                    </div>
                </form>
            </div>
        </Modal>
    </Fragment>
  )
}

export default AddMovies