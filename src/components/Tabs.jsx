import React from 'react'
import Wrapper from './wrapper'
const Tabs = () => {
  return (
    <Wrapper>
    <div className='flex justify-center items-center flex-wrap mx-auto'>
        {
            Array(10).fill(0).map((item)=>(

                <button className='bg-black px-6 py-2 text-white rounded-md font-semibold text-xl m-6'>Fruits</button>
            ))
        }
    </div>
    </Wrapper>
  )
}

export default Tabs