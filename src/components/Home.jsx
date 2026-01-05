import React from 'react'
import Navbar from './Navbar'
import Tabs from './Tabs'
import Card from './Card'
import ResultGrid from './ResultGrid'

const Home = () => {
  return (
    <div>
           <Navbar />
    <Tabs />
    <Card />
    <ResultGrid />
    </div>
  )
}

export default Home