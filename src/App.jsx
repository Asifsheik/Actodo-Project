import React from 'react'
import Header from './components/Header'
import Card from './components/Card'
import Todocontainer from './components/Todocontainer'

const App = () => {
  return (
    <div className='bg-black p-16'>
      <div className='bg-[#EFEFEF] p-10 border rounded-md'>
      <Header/>
      <div className='flex justify-between gap-7 my-5 flex-wrap'>
        <Card bgcolor={"#8272DA"} title={"08-12-2026"} subtitle={"Navalur,Chennai"}/>
        <Card bgcolor={"#FD6663"} title={"December"} subtitle={"23:55:02"}/>
        <Card bgcolor={"#FCA201"} title={"React Project"} subtitle={"Practicing Developing webpage Build "}/>
      </div>
      <div><Todocontainer/></div>
      </div>

    </div>
  )
}

export default App