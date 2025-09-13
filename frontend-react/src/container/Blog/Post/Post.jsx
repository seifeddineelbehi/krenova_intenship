
import React, {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import { Link } from "react-router-dom";


import {urlFor, client} from  '../../../client';
import './Post.scss';

function Post() {

  const [post,  setPost] = useState([]);
   
        useEffect(() => {
            const query = '*[_type == "post"]';

            client.fetch(query)
              .then((data) => setPost(data))
        }, []);

  return (
    <>

    
      <div className='app__Post-profiles'>
        <h2 className='app__Post-title'>Explore Our Blog</h2>
        <p className='Post-p'> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti, commodi non quo culpa suscipit atque.</p>
        <div className="Post-hr"></div>

        {post.map((post, index) => (


 
          
            <motion.div 
             whileInView={{y: [100, 0], opacity:[0, 1]}}
             transition={{duration: 0.5}}
             whileHover={{ scale:1.05}}
             className="app__Post-item"
            key={post.name+ index}
            >

            <img src={urlFor(post.image)} alt={post.name} />
            <div className="app__Post-items">
            <h2 className='bold-text' style={{marginTop: 20}}>{post.name}</h2>
            <p className='p-text' style={{marginTop:10}}>{post.date}</p>

            <Link to={`/blog/${post._id}`} className="app__Post-button">
              Read More 
              <span className="flech">→</span>
            </Link>
            

            </div>
          </motion.div>

        ))}
      </div>

      </>
  );
}

export default Post;