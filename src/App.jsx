import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Cards from "./components/Cards"
import ShopCollection from './components/ShopCollection'
import NewCollection from './components/NewCollection'
import ShopSport from './components/ShopSport'
import Description from './components/Description'
import Promotion from './components/Promotion'
import SiteMap from './components/SiteMap'
import Footer from './components/Footer'

import './index.css'
//cards imgs
import Heart from './assets/Heart.svg'
import shoesCard1 from './assets/shoesCard1.svg'
import shoesCard2 from './assets/shoesCard2.svg'
import shoesCard3 from './assets/shoesCard3.svg'
import thirdCard from './assets/thirdCard.svg'


//Gender Collection
import ManCol from './assets/manCol.svg'
import WomanCol from './assets/womanCol.svg'
import KidsCol from './assets/kidsCol.svg'



function App() {
  const shoes = [
    { img: Heart, image: shoesCard1, title: 'Air Jordan 1 Retro Low Voodoo', descr: 'Men’s shoes', price: '379,99' },
    { img: Heart, image: shoesCard2, title: 'Dunk Low Active Fuchsia', descr: 'Women’s shoes', price: '169,99' },
    { img: Heart, image: shoesCard3, title: 'Dunk Low Black White', descr: 'Unisex shoes', price: '144,99' },
    { img: Heart, image: thirdCard, title: 'Package Lightweight Jacket', descr: 'Unisex jacket', price: '104,99' }
  ];

  const collection = [
    { img: WomanCol, title: 'WOMENS' },
    { img: ManCol, title: 'MENS' },
    { img: KidsCol, title: 'KIDS' },
  ];

  return (
    <div>
      <Navbar />
      <Hero />
      <Cards items={shoes} />
      <ShopCollection items={collection} />
      <NewCollection />
      <ShopSport />
      <Description />
      <Promotion />
      <SiteMap />
      <Footer />
    </div>
  )
}

export default App
