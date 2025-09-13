import React, { useEffect, useState } from 'react';
import './About.scss';
import {motion} from 'framer-motion';
import {urlFor, client} from '../../../client';

const About = () => {
  const [services,  setServicesContent ] = useState([]);
  useEffect(() => {
    const query = '*[_type == "services"]';

    client.fetch(query)
      .then((data) => setServicesContent(data))
  }, []);

  return (
    <>
      <div className="app__About">
      <motion.div 
        whileInView={{y: [100, 0], opacity:[0, 1]}}
        transition={{duration: 0.8}}
      >
        <h2 className='app-title'>Our Services</h2>
        <div className='app__profiles'>
      
          {services.map((service, index) => (
            <motion.div
              whileInView={{ opacity: 1 }}
              whileHover={{ scale:1.1}}
              transition={{ duration: 0.5, type:'tween' }}
              className="app__profile-item"
              key={service.title+ index}
            >
              <img src={urlFor(service.image)} alt={service.title} />
              <h2 className='bold-text' style={{marginTop: 20}}>{service.title}</h2>
              <p className='p-text' style={{marginTop:10}}>{service.description}</p>
            </motion.div>
          ))}
        </div>
        <div className='pp'/>

      </motion.div>
      </div>
    </>
  );
}

export default About;
