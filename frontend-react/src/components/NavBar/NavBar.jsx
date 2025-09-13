import React from 'react';
import { Link } from 'react-router-dom';
import {images} from '../../constants';

import './NavBar.scss';


const NavBar = () => {
  return (
    <nav className='app__navBar'>
        
        <div className='app_navBar-logo'>
            <img src={images.logo} alt="logo"
              style={{ 
              borderRadius:"50%",
              width:"50px"
            }}
            />
        </div>

        <ul className='app__navBar-links'>
            <li className='app__flex p-text'>
              <Link to="/">Home</Link>
            </li>
            <li className='app__flex p-text'>
              <Link to="/portfolio">Portfolio</Link>  
            </li>
            <li className='app__flex p-text'>
              <Link to="/blog">Blog</Link>
            </li>
        </ul>
    </nav>
  );
}
export default  NavBar;
