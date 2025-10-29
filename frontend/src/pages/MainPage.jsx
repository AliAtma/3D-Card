import React, { useState } from 'react'
import OnePiece from '../img/One_Piece.jpg'
import {useMotionValue, useTransform, motion} from 'framer-motion'
import axios from 'axios'
import { useEffect } from 'react'
import Card from '../components/Card'
import AddMovies from '../components/AddMovies'
const MainPage = ({search}) => {

  return (
    <div>
      <AddMovies/>
      <Card search={search}/>
    </div>

  )
}

export default MainPage