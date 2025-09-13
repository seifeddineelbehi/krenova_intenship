import React, {useState} from 'react';
import {images} from '../../../constants';
import {client} from '../../../client';
import './Footer.scss';
import { socialImgs } from '../../../constants';

import { Link } from "react-router-dom";
const Footer = () => {

  const [formData, setFormData] = useState({ name:'', email:'', message:''})
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const{name, email, message} = formData;
  const handleChangeInput = (e) => {
    const {name, value } = e.target;
    setFormData({ ...formData, [name]: value});
  }

  const handleSubmit = () => {
    setLoading(true);

    const contact = {
      _type: 'contact',
      name: name,
      email: email,
      message: message,
    }

    client.create(contact)
    .then(() => {
      setLoading(false);
      setIsFormSubmitted(true);
    })
  }
  return (
    <>
      <div id="contact" className="app__footer">
        <div className="footer-head">
          <h2 className="footer-text">Contact Us</h2>
          <p>From here you can get in touch with us and ask anything you're questioning about</p>
        </div>
        <div className="app__footer-cards">
          <div className="app__footer-card">
            <img src={images.email} alt="email" />
            <a href="mailto:krenova@gmail.com" 
            className='p-text'>krenova@gmail.com</a>
          </div>
          <div className="app__footer-card">
            <img src={images.phone} alt="mobile" />
            <a href="tel: +216 12 354 678" 
            className='p-text'>+216 12 354 678</a>
          </div>
        </div>

        {!isFormSubmitted ? 
        <div className="app__footer-form ">
          
          <div className="app__flex">
            <input className='p-text' type="text" 
            placeholder="your name here" 
            name='name' value={name} 
            onChange={handleChangeInput} />
          </div>

          <div className="app__flex">
            <input className='p-text' type="email" 
            placeholder="your email here" 
            name='email' value={email} 
            onChange={handleChangeInput} />
          </div>

          <div>
            <textarea className='p-text'
            placeholder='type you message'
            value={message} name="message" 
            onChange={handleChangeInput}
            cols="30" rows="10"/>
          </div>

          
            <button type='button' className='p-text' onClick={handleSubmit}>
              {loading ? 'Sending' : 'Send Message'} 
            </button>
       
        </div>
        : <div>
          <h3 className='footer-thanks'>Thank you for getting in touch !</h3>
        </div>}

      </div>

      
      <div className="footer">
        <div className="footer__blog">
          <Link to="/blog">
            <a className='blog' href="/">Visit Our Blog</a>
          </Link>
        </div>
        <div className="socials">
          {socialImgs.map((img) => (
            <a className='footer__icon' target="_blank" rel='noopener noreferrer' href={img.url} key={img.url}>
              <img src={img.imgPath} alt='img' />
            </a>
          ))}
        </div>
        
        <div className="footer__copy">
          <p className='copyrights'>
          © {new Date().getFullYear()}   Krenova Consultion. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
}
export default Footer;

