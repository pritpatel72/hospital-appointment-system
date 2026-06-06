import React from 'react'
import Header from '../componets/Header'
import SpecialityMenu from '../componets/SpecialityMenu'
import TopDoctors from '../componets/TopDostors'
import Banner from '../componets/Banner'

function Home() {
    return (
        <div>
        <Header/>
        <SpecialityMenu/>
        <TopDoctors/>
        <Banner/>
        </div>
    )
}

export default Home
