import React from 'react'
import LeftSideBar from './LeftSideBar'
import Home from './Home'
import { Routes, Route } from 'react-router-dom'
import AllNotes from './AllNotes'

const MainContent = () => {
  return (
    <div className='h-full w-screen flex bg-black rounded-tl-3xl'>
      <LeftSideBar />

      <Routes>
        <Route path='/' element={<Home />}>Home</Route>
        <Route path='/allnotes' element={<AllNotes/>}>All Notes</Route>
      </Routes>
      
    </div>
  )
}

export default MainContent