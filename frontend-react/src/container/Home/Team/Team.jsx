import React, {useState, useEffect} from 'react';
import {motion} from 'framer-motion';

import {urlFor, client} from  '../../../client';
import './Team.scss';

    const Team = () => {
        const [Team,  setTeam] = useState([]);
      
        useEffect(() => {
            const query = '*[_type == "Team"]';
        
            client.fetch(query)
              .then((data) => setTeam(data))
          }, []);
              

  return (
    <>
    <div className="app__Team">
    <motion.div 
      whileInView={{y: [100, 0], opacity:[0, 1]}}
      transition={{duration: 0.8}}
    > 
      <h2 className='app__Team-title'>Our Team</h2>
      <div className="Team-hr"></div>

      <div className='app__Team-profiles'>
        {Team.map((Team, index) => (
          <motion.div
            whileInView={{ opacity: 1 }}
            whileHover={{ scale:1.1}}
            transition={{ duration: 0.5, type:'tween' }}
            className="app__Team-item"
            key={Team.name+ index}
          >
            <img src={urlFor(Team.image)} alt={Team.name} />
            <h2 className='bold-text' style={{marginTop: 20}}>{Team.name}</h2>
            <p className='p-text' style={{marginTop:10}}>{Team.description}</p>
          </motion.div>
        ))}
      </div>


      </motion.div>
    </div>
    </>
  );
}

export default Team;
