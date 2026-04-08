import React from 'react'
import '../styles/Footer.css'
import Facebook from '../assets/facebook.svg'
import Twitter from '../assets/twitter.svg'
import Youtube from '../assets/youtube.svg'
import Instagram from '../assets/instagram.svg'

function Footer() {
    return (
        <div className='footer__backGround'>
            <div className='container--footer'>

                <div className='footerItem'>
                    <ul className='ul--container'>
                        <a href="#" className='titleFooter--link' ><li className='titleFooter'>FIND A STORE</li></a>
                        <a href="#" className='titleFooter--link'><li className='titleFooter'>NIKE JOURNAL</li></a>
                        <a href="#" className='titleFooter--link'><li className='titleFooter'>BECOME A MEMBER</li></a>
                        <a href="#" className='titleFooter--link'><li className='titleFooter'>FEEDBACK</li></a>
                        <a href="#" className='titleFooter--link'><li className='titleFooter'>PROMO CODES</li></a>
                    </ul>
                </div>


                <div className='footerItem'>
                    <ul className='ul--container'>
                        <a href="#" className='titleFooter--link'><li className='titleFooter'>GET HELP</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Order Status</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Shipping and Delivery</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Returns</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Payment Options</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Contact Us</li></a>
                    </ul>
                </div>


                <div className='footerItem'>
                    <ul className='ul--container'>
                        <a href="#" className='titleFooter--link'><li className='titleFooter'>ABOUT NIKE</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>News</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Careers</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Investors</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Sustainability</li></a>
                    </ul>
                </div>


                <div className='footerItem'>
                    <ul className='ul--container'>
                        <a href="#" className='titleFooter--link'><li className='titleFooter'>JOIN US</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Nike App</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Nike Run Club</li></a>
                        <a href="#" className='linkFooter--link'><li className='linkFooter'>Nike Training Club</li></a>
                    </ul>
                </div>


                <div className='footerItem'>
                    <ul className='ul--container'>
                        <a href="#" className='titleFooter--link'><h1 className='titleFooter'>SOCIAL</h1></a>
                        <a href="#"><img className='imgFooter' src={Facebook} alt="Social Media" /></a>
                        <a href="#"><img className='imgFooter' src={Instagram} alt="Social Media" /></a>
                        <a href="#"><img className='imgFooter' src={Twitter} alt="Social Media" /></a>
                        <a href="#"><img className='imgFooter' src={Youtube} alt="Social Media" /></a>
                    </ul>
                </div>

            </div>

            <div className="details">
                <div className="info">
                    <ul className='list--container'>
                        <li className='detailItem'><a href="#" className='deteilItem--link'>Australia</a></li>
                        <li className='detailItem'> <a href="#" className='deteilItem--link'>Guides</a></li>
                        <li className='detailItem'><a href="#" className='deteilItem--link'>Terms of Use</a></li>
                        <li className='detailItem'><a href="#" className='deteilItem--link'>Terms of Sale</a></li>
                        <li className='detailItem'> <a href="#" className='deteilItem--link'>Company Details</a></li>
                        <li className='detailItem'><a href="#" className='deteilItem--link'>Modern Slavery Act</a></li>
                        <li className='detailItem'> <a href="#" className='deteilItem--link'>Privacy & Cookie Policy</a></li>
                        <li className='detailItem'><a href="#" className='deteilItem--link'>Cookie Settings</a></li>
                    </ul>
                </div>
                <hr className='line' />
                <div className="copyRights">

                    <p className='copy__right--text'>&copy; 2026 Olrich Redesign  | All Rights Reserved</p>
                </div>

            </div>


        </div>
    )
}

export default Footer
