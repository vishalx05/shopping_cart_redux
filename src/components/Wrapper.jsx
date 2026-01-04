import React from 'react'

const  Wrapper = ({children}) => {
  return (
    <div className='w-full '>
        <div className='w-[70%] mx-auto'>
                        {children}
        </div>
    </div>
  )
}

export default Wrapper