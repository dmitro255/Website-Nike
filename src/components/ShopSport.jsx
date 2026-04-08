import React from 'react'
import Basket from '../assets/basket.svg'
import Football from '../assets/football.svg'
import Tennis from '../assets/tennis.svg'
import LeftArrow from '../assets/Arrow---Left.svg'
import RightArrow from '../assets/Arrow---Right.svg'
import '../styles/ShopSport.css'

function ShopSport() {
    return (
        <div className='container'>
            <div className='head__nav'>
                <h1 className='main__title'>SHOP BY SPORT</h1>
                <div className='both__arrow'>
                    <div className='arrow'><img src={LeftArrow} alt="LeftArrow" /></div>
                    <div className='arrow'><img src={RightArrow} alt="RightArrow" /></div>
                </div>
            </div>

            <div className="card--container">
                <div className='card'>
                    <img src={Football} alt="Football" />
                    <h5 className='titleSport'>FOOTBALL</h5>
                    <p className='descrSport'>1904 items</p>
                </div>

                <div className='card'>
                    <img src={Basket} alt="Basket" />
                    <h5 className='titleSport'>BASKETBALL</h5>
                    <p className='descrSport'>1106 items</p>
                </div>

                <div className='card'>
                    <img src={Tennis} alt="Tennis" />
                    <h5 className='titleSport'>TENNIS</h5>
                    <p className='descrSport'>1629 items</p>
                </div>
            </div>
        </div>
    )
}

export default ShopSport
