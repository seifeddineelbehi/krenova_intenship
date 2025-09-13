import React from "react";
import { motion } from "framer-motion";
import { images } from "../../../constants";
import { Link } from "react-router-dom";
import { socialImgs } from '../../../constants';

import "./OurStory.scss";

const OurStory = () => {
  return (
    <>
      <h1>Our Story</h1>
      <p>This is our story section.</p>


      <div className="app__Ourstory">

        <div className="Ourstory-section">
            <motion.div 
            whileInView={{x: [100, 0], opacity:[0, 1]}}
            transition={{duration: 0.8}}
            >
              <div class="image-container">
              <img className="app__Ourstory-img" src={images.Story2} alt="Story"/>
              </div>
            </motion.div>
            <motion.div 
            whileInView={{x: [-100, 0], opacity:[0, 1]}}
            transition={{duration: 0.8}}
            >
              <h2>Our Story</h2>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptate, labore culpa sunt explicabo ducimus placeat cupiditate voluptatem voluptatibus sint, minima a facere itaque non molestias eum! Harum rerum dignissimos autem.
                <br/> <br/> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Unde veritatis odit ea, porro ex ut tempore, labore, non asperiores cumque sunt perferendis at.
                Et necessitatibus iste mollitia quas, at fuga!<br/><br/>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab vitae nesciunt libero totam mollitia architecto eaque nam aut nihil ducimus vero ut nostrum blanditiis dolor rerum explicabo, voluptate esse iure! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis quia reprehenderit earum magni enim provident? Pariatur ea eligendi, necessitatibus magni esse, voluptatem amet velit quae atque vitae voluptatum, recusandae et!
                <br/><br/> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Et qui, ipsa placeat vero expedita nostrum perferendis enim id necessitatibus modi soluta eligendi aperiam nobis sequi quae! Dolorem, voluptate. Ipsam, dicta!</p>
            </motion.div>
          </div>


        <div className="section">
          <motion.div 
          whileInView={{x: [-100, 0], opacity:[0, 1]}}
          transition={{duration: 0.8}}
          >
            <img className="app__Ourstory-photo" src={images.Story1} alt="Story"/>
          </motion.div>
          <motion.div 
          whileInView={{x: [100, 0], opacity:[0, 1]}}
          transition={{duration: 0.8}}
          >
            <h2>Our Mission</h2>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptate, labore culpa sunt explicabo ducimus placeat cupiditate voluptatem voluptatibus sint, minima a facere itaque non molestias eum! Harum rerum dignissimos autem.
              <br/> <br/> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Unde veritatis odit ea, porro ex ut tempore, labore, non asperiores cumque sunt perferendis at.
              <br/><br/> Et necessitatibus iste mollitia quas, at fuga!</p>
          </motion.div>
        </div>

        <div className="section">
          <motion.div 
          whileInView={{x: [-100, 0], opacity:[0, 1]}}
          transition={{duration: 0.8}}
          >
            <img className="app__Ourstory-photo" src={images.Story4} alt="Story"/>
          </motion.div>
          <motion.div 
          whileInView={{x: [100, 0], opacity:[0, 1]}}
          transition={{duration: 0.8}}
          >
            <h2>Our Vision</h2>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis voluptatem quidem, cupiditate distinctio nisi cum non iusto doloribus tempora, ab perferendis. Aspernatur ipsa velit sequi deleniti odio. Qui, unde sequi. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo sequi! Voluptate in quos modi, fugit quis eos. 
              <br/><br/>Natus aperiam libero officiis error, quasi dignissimos sit. Quia atque voluptas perferendis?</p>
          </motion.div>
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
      </div>

    </>

  );
};

export default OurStory;
