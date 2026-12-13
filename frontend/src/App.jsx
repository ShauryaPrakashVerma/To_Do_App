import React from 'react'
import Navbar from './components/Navbar'
import MainContent from './pages/MainContent'

const App = () => {
  return (
    <div className='h-screen w-screen flex flex-col'>
      <Navbar />
      
      <MainContent/>
      
    </div>
  )
}

export default App