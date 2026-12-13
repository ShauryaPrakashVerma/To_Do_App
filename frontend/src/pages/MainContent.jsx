import React from 'react'
import LeftSideBar from './LeftSideBar'
import RightContent from './RightContent'

const MainContent = () => {
  return (
    <div className='h-full w-screen flex bg-black'>
      <LeftSideBar />
      <RightContent/>
    </div>
  )
}

export default MainContent