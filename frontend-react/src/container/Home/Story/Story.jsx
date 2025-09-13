import React from 'react';
import { motion } from 'framer-motion';
import './Story.scss';
import {images} from '../../../constants';
import {useNavigate} from 'react-router-dom'

const Story = () => {

  const navigate = useNavigate();

  return (
   
    <div className="app__story">
        <div className="app__story-info">
            <motion.div 
            whileInView={{x: [100, 0], opacity:[0, 1]}}
            transition={{duration: 0.8}}
            >
            <img className="app__story-photo" src={images.Story3} alt="Story"/>
            </motion.div>
            <motion.div 
             whileInView={{y: [100, 0], opacity:[0, 1]}}
             transition={{duration: 0.8}}
            >
            <h2 className='app__story-title'>Our Story</h2>
            <p className='app__story-p'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis fugit eum tempore quia, totam repellendus. Sint ducimus minus eveniet quisquam, odit exercitationem, dolores sapiente consequuntur nam alias explicabo non vitae!
            <br/><br/>Maiores soluta vero perferendis nulla tempora? Atque doloremque saepe dicta consectetur iusto omnis voluptatum alias voluptatibus quaerat quas repudiandae, porro laboriosam cupiditate?
            </p>

            <button onClick={() => navigate("/our-story")} type='submit' className='app__story-button'>Read More</button>

            </motion.div>
        </div>
        
    </div>

    
  )
}

export default Story;
