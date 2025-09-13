import React from 'react';
import './Header.scss';
import {motion} from 'framer-motion';
//import {images} from  '../../constants';


const Header = () => {
  return (
    <div
    className="header-background"
    >
    <div className='app__header app__flex'>
     
      <div className='header-div'/>
      <motion.div 
      whileInView={{y: [-100, 0], opacity:[0, 1]}}
      transition={{duration: 0.8}}
      className="app__header-info"
      >
        <div className='header-div'>
        <div className='app__header-badge'>
          <div className='badge-cmp app__flex'>
              <p className='header-text'>Hello, we are</p>
              <h1 className='header-title'>Krenova Consulting</h1>
          </div>

          <div className='badge-cmp app_flex'>
            <p className='header-text'>(intro)Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam aliquid id nihil ex a dolore alias autem qui perferendis sit porro consectetur, dicta fugiat optio earum soluta minima quia velit.</p>

              <a href="#contact" className='app__header-button'>Contact Us</a>

          </div>
          </div>
        </div>

      </motion.div>
      </div>
    </div>
  );
}

export default Header ;
