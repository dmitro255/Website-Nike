import React from 'react'
import '../styles/ShopCollection.css'
import '../styles/ShopCollection.css'
import ShopCollectionItem from './ShopCollectionItem'



function ShopCollection({items}) {
    return (
        <div className='container--card'>
            <h1 className='titleShopCollection'>SHOP BY COLLECTION</h1>
            <div className="collection--area">
                {items.map((item, index) => (
                    <ShopCollectionItem key={index} {...item} />
                ))}

            </div>
        </div>
    )
}

export default ShopCollection
