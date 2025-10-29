import { useState } from 'react'
import './App.css'
import Navbar from './Layout/Navbar'
import Card from './components/Card'
import AddMovies from './components/AddMovies'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Category from './pages/Category'
import MainPage from './pages/MainPage'
import Info from './pages/Info'

function App() {
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route path='/' element={<MainPage search={search}/>}></Route>
        <Route path="/:category" element={<Category search={search} />}></Route>
        <Route path='/info/:productId' element={<Info/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
