import React from 'react'
import thirstImg from '../assets/thirstImg.svg'
import secImg from '../assets/secImg.svg'
import '../styles/NewCollection.css'



function NewCollection() {
    return (
        <div className='container'>
            <h1 className='main__title'>OUR NEW COLLECTION</h1>
            <div className="twoBlocks">
            <div className='thirstBlocks'>
                <img  className='imgShoe' src={secImg} alt="Shoes" />
                <div className='text'>
                    <h1 className='titleCollection'>NIKE X SPACE JAME : A NEW LEGACY</h1>
                    <p className='descr'>To celebrate the release of Space Jam: A New Legacy, Nike and <br/> Converse have joined forces to create an apparel and footwear <br/> collection worthy of Bugs Bunny and LeBron.</p>
                </div>
            </div>
            <div className='secondBlock'>
                <img src={thirstImg} alt="Shoes" />
                <div className='text'>
                    <h1 className='titleCollection'>Nike Black History Month</h1>
                    <p className='descr'>Nike is celebrating Black History Month with a new collection <br/>highlighted by customizable Air Force 1 sneakers.</p>
                </div>
            </div>
            </div>
        </div>
    )
}

export default NewCollection
