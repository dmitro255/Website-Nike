import React from 'react'
import '../styles/SiteMap.css'
function SiteMap() {
    return (

        <div className='container--map'>

            <div className='mapItem'>
                <h1 className='titleMap'>SHOES</h1>
                <ul>
                    <a href="#" className='site__map--link'><li className='textMap'>Golf Shoes</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Winter Trainers</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Gore Tex Trainers</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Walking Trainers</li></a>
                </ul>

            </div>
            <div className='mapItem'>
                <h1 className='titleMap'>CLOTHING</h1>
                <ul>
                    <a href="#" className='site__map--link'><li className='textMap'>All Clothing</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Yoga Trousers</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Tech Fleece Joggers</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Tech Fleece Pants</li></a>
                </ul>
            </div>
            <div className='mapItem'>
                <h1 className='titleMap'>KIDS</h1>
                <ul>
                    <a href="#" className='site__map--link'><li className='textMap'>Kids’ Sliders</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Kids’ Tracksuit Sale</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Kids’ Puffer Jacket</li></a>
                </ul>
            </div>
            <div className='mapItem'>
                <h1 className='titleMap'>FEATURED</h1>
                <ul>
                    <a href="#" className='site__map--link'><li className='textMap'>Football Club Teams</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Football</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Nike Run Club</li></a>
                    <a href="#" className='site__map--link'><li className='textMap'>Nike Training Club</li></a>
                </ul>
            </div>

        </div>
    )
}

export default SiteMap
