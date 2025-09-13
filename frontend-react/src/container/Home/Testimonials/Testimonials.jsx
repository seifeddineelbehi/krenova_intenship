import React, {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import {HiChevronLeft, HiChevronRight} from 'react-icons/hi';


//import {AppWrap, MotionWrap} from '../../Wrap';
import {urlFor, client} from  '../../../client';
import './Testimonials.scss';

const Testimonials = () => {
  const [testimonials, setTestimonials] =useState([]);
  const [currentIndex, setCurrrentIndex] = useState(0);

  const handleClick = (index) => {
    setCurrrentIndex(index);
  }

  useEffect(() => {
    const query = '*[_type == "testimonials"]';
    
    client.fetch(query)
    .then((data) => {
      console.log("Fetched testimonials:", data);
      setTestimonials(data);
    })
  }, []);

  const test = testimonials[currentIndex];

  return (
    <>
      <motion.div 
      whileInView={{y: [100, 0], opacity:[0, 1]}}
      transition={{duration: 0.8}}
      >
      {testimonials.length > 0 && (
        <>
          <div className="app__testimonials">
            <h2 className='app__title'>Clients Feedback</h2>
            <div className="app__testimonial-item">
              <div className="app_border">
              <img className='app__image' src={urlFor(testimonials[currentIndex].image)} alt="testimonial" />
              <div className='app__testimoials-content'>
                <p className='p-text'>{test.feedback}</p>
                <div>
                  <h3 className='bold-text'>{test.name}</h3>
                </div>
              </div>
              </div>
            </div>

          <div className="app__testimonials-btns">
            <div className="app__btn" onClick={() => handleClick(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)}>
              <HiChevronLeft/>
            </div>
            <div className="app__btn" onClick={() => handleClick(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1)}>
              <HiChevronRight/>
            </div>
          </div>
          </div>
        
        </>
      )}

      </motion.div>
    </>
  );
}

export default Testimonials;
