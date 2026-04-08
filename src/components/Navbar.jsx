import React from 'react'
import Logo from '../assets/Vector.png'
import Bag from '../assets/cart.svg'
import Favorite from '../assets/favorite.svg'
import Search from '../assets/search.svg'
import '../styles/Navbar.css'

function Navbar() {
    return (
        <div className='container--nav separator'>
            <div className='container--logo'>
                <img src={Logo} alt="Logo" className='img_logo' />
            </div>

            <ul className='header_nav'>
                <li><a href="#" className='singleNav'>New arrivals</a></li>
                <li><a href="#" className='singleNav'>Men</a></li>
                <li><a href="#" className='singleNav'>Women</a></li>
                <li><a href="#" className='singleNav'>Kids</a></li>
                <li><a href="#" className='singleNav'>Collection</a></li>
            </ul>

            <div className='cartArea'>

                <div className="iconBox--search">
                    <a href="#" className='img--search'><img src={Search}></img></a>
                </div>

                <div className="iconBox--favorite">
                    <a href="#" className='img--favorite'><img src={Favorite}></img></a>
                </div>

                <div className='iconBox--bag'>
                    <a href="#" className='img--bag'><img src={Bag}></img></a>
                </div>

            </div>

        </div>
    )
}

export default Navbar
