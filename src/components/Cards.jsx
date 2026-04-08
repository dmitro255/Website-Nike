import React from 'react'
import '../styles/Cards.css'
import RightArray from '../assets/Arrow---Right.svg'
import LeftArray from '../assets/Arrow---Left.svg'
import CardItem from '../components/CardItem'



function Cards({items}) {
    return (
        <div className='cards--container'>

            <div className="head--nav">
                <div className='left--nav'>
                    <h1 className='title__main'>NEW ARRIVALS</h1>
                    <div className='naviagation__arrays'>
                        <a href="#"><div className='container--array'><img className='array--left array' src={LeftArray} alt="Left Array" /></div></a>
                        <a href="#"><div className='container--array'><img className='array--right array' src={RightArray} alt="Right Array" /></div></a>
                    </div>
                </div>


                <h6 className='link'><a href="#">See all items</a></h6>
            </div>
            <div className="cards">
                {items.map((item, index) => (
                    <CardItem key={index} {...item} />
                ))}

            </div>
        </div >
    )
}

export default Cards
