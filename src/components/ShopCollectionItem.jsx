import React from 'react'

function ShopCollectionItem(props) {
    return (

        <div className='descr'>
            <a href="#"><img className='singleImg' src={props.img} alt="Woman collection" /></a>
            <h1 className='genderDescr'>{props.title}</h1>
        </div>

    )
}

export default ShopCollectionItem
