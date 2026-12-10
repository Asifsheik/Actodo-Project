import React from 'react'


const Header = (props) => {
  return (
    <div>
    <h1 className='text-4xl font-medium'>Hello {props.username}</h1>
    <p className='p-2.5'>Help you to manage Activities :)</p>  
    </div>
  )
}

export default Header