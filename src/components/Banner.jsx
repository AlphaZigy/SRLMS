import React from 'react'
import { Link } from 'react-router-dom'
import hero from '../assets/public.png'
import ApprovalIcon from '@mui/icons-material/Approval';
import ShopIcon from '@mui/icons-material/Shop';
import { BsBusFrontFill } from 'react-icons/bs';

const Banner = () => {
  return (
    <>
      <div className="banner-omni">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4">
                <div className="hero-left">
                    <div className="banner-title">Flexible Delivery Options</div>
                    <h1>Crown Your Cargo: Book, Pay, Track—All in One Place</h1>
                    <p>Manage your logistics with ease. Book your shipments online, pay securely, and monitor every delivery from pickup to drop-off with our integrated tracking system.</p>

                    <div className="actions">
                        <Link to="services" className="btn-omni"><BsBusFrontFill className="icon"/> Book a Shipment </Link>
                        <Link to="services" className="btn-omni-outline"><ShopIcon className="icon"/> View Services</Link>
                    </div>
                </div>
            </div>

            <div className="col-lg-6 mb-4">
              <div className="hero-right">
                  <img src={hero} alt="Mobile Brands" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </div>      
    </>
  )
}

export default Banner
