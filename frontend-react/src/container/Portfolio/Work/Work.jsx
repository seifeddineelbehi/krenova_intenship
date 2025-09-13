
import React, {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import { Link } from "react-router-dom";


import {urlFor, client} from  '../../../client';
import './Work.scss';

function Portfolio() {

  const [work,  setWork] = useState([]);
   
        useEffect(() => {
            const query = '*[_type == "work"]';

            client.fetch(query)
              .then((data) => setWork(data))
        }, []);

  return (
    <>

    
      <div className='app__Work-profiles'>
        <h2 className='app__Work-title'>Our Projects</h2>
        <div className="Work-hr"></div>

        {work.map((work, index) => (
 
          
            <motion.div 
             whileInView={{y: [100, 0], opacity:[0, 1]}}
             transition={{duration: 0.8}}
             className="app__Work-item"
            key={work.name+ index}
            >

            <img src={urlFor(work.image)} alt={work.name} />
            <div className="app__Work-items">
            <h2 className='bold-text' style={{marginTop: 20}}>{work.name}</h2>
            <p className='p-text' style={{marginTop:10}}>{work.description}</p>

            <Link to={`/Portfolio/${work._id}`} className="app__Work-button">
              Read More 
            </Link>

            </div>
          </motion.div>

        ))}
      </div>

      </>
  );
}

export default Portfolio;