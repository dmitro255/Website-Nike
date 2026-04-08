import React from 'react'
import '../styles/Hero.css'



function Hero() {
    return (
        <div>
            {/* интро блок */}
            <div className='container--smallIntro'>

                <div className='container--smallIntro__text'>
                    <p className='smallIntro__text'>Members : Free Shipping on Orders $50+</p>
                </div>

                <div className='container--btn__join'>
                    <a href='#' className='btn__join'>Join Now</a>
                </div>

            </div>

            {/* новый блок */}
            <div className="green__background">
                <div className='container--half__circle'>
                    <div className='big_card'>

                        <div className="container--decription">
                            <h1 className="retro__title">RETRO LOW</h1>
                            <div className="voodoo">
                                <h1 className="voodoo--title">VOODOO</h1>
                            </div>
                            <p className="retro__description">The Nike Dunk Low SE Jackpot GS is a low-cut <br />
                                sneaker with hints of grey, white, blue, and red.</p>

                            <button className='shop__now--btn'>SHOP NOW!</button>

                        </div></div>
                        <div className='button__area'>
                            <button className='btn1 btn'></button>
                            <button className='btn2 btn'></button>
                            <button className='btn3 btn'></button>
                        </div>

                    
                </div>
            </div>
        </div>
    )
}

export default Hero
