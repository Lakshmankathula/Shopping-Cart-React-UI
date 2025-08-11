

import React, {useState} from 'react'
import Header from '../components/Header.jsx'
import Collections from '../components/Collections.jsx'
import Banner from '../components/Banner.jsx'
import Footer from '../components/Footer.jsx'

import {Gents,Ladies} from '../data.js'
import WomenCollection from '../components/WomenCollection.jsx'

const MainPage = () => {

    const [gentsFashion, setGentsFashion] =useState(Gents)
    const [ladiesFashion,setLadiesFashion]=useState(Ladies)

    console.log(Gents)
  return (
    <div>
        <Header />
        <Banner />
        <Collections gentsFashion={gentsFashion}/>
        <WomenCollection ladiesFashion={ladiesFashion} />
        <Footer />
        
    </div>
  )
}

export default MainPage