import React from 'react'

function CardItem(props) {
    return (
        <div className='singleCard'>
            <div className="images__card">
                <div className='heart__circle'><button className='btn__heart'><img src={props.img} alt='Heart' className='img__card' /></button></div>
                <div className='mainImg--area'><img className='mainImg' src={props.image} alt={props.title} /></div>
            </div>
            <div className="descr__card">
                <h6 className='title__shoes'>{props.title}</h6>
                <h6 className='descr__shoes'>{props.descr}</h6>
                <h6 className='price__shoes'>{props.price}</h6>
            </div> 
        </div>
    )
}
export default CardItem
    