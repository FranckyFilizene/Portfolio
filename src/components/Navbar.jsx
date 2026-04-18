import React from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.scss';
import { FaHome } from 'react-icons/fa';
import { MdContacts } from 'react-icons/md';
import { CgMore, CgAlbum, } from 'react-icons/cg';
import { FaProjectDiagram } from 'react-icons/fa';
import { GoProject } from 'react-icons/go';

const Navbar = () => {
  return (
    <div className='d-flex align-items-center justify-content-between p-2 fixed-top' id='header_containt'>
        <div className='d-flex justify-content-center align-items-center gap-1'>
            <CgAlbum size={30} style={{color : 'orangered'}}/>
            <h3 id='color_titre'>P-ortfolio</h3>
        </div>
        <ul className='d-flex justify-content-center align-items-center list-unstyled text-black gap-4 text-decoration-none' id='nav'>
          <li className='d-flex justify-content-center align-items-center gap-1'>
            <FaHome size={15} style={{color : 'White'}}/>
            <Link to ='/' className='text-decoration-none text-white small fw-bold'>Home</Link>
          </li>
          <li className='d-flex justify-content-center align-items-center gap-1'>
            <FaProjectDiagram size={15} style={{color : 'white'}}/>
            <Link to= '/Experience' className='text-decoration-none text-white small fw-bold'>Experience</Link>
          </li>
          <li className='d-flex justify-content-center align-items-center gap-1'>
             <GoProject size={15} style={{color : 'white'}}/>
            <Link to= '/Project' className='text-decoration-none text-white small fw-bold'>Project</Link>
          </li>
          <li className='d-flex justify-content-center align-items-center gap-1'>
             <MdContacts size={15} style={{color : 'white'}}/>
            <Link to= '/Contact' className='text-decoration-none text-white small fw-bold'>Contact</Link>
          </li>
        </ul>
    </div>
  )
}

export default Navbar
