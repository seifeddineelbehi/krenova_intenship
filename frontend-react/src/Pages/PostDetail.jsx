import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PortableText } from "@portabletext/react";
import { client, urlFor } from "../client";
import { motion } from "framer-motion";

import './PostDetail.scss';


function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    client.fetch(
        `*[_type == "post" && _id == $_id][0]{
          name,
          date,
          image,
          body
        }`,
        { _id: id }
      ).then((data) => setPost(data));
  }, [id]);
  


  

  if (!post) return <p>Loading...</p>;

  return (
    <div className="app__PostDetail">
      <h1 className="app__PostDetail-title">{post.name}</h1>
      <p className="app__PostDetail-date" >{post.date}</p>
      <div className="content">
      <motion.div 
        whileInView={{x: [100, 0], opacity:[0, 1]}}
        transition={{duration: 0.8}}
      >
        <div className="img">
            <img className="app__PostDetail-img" src={urlFor(post.image)} alt={post.name} />
        </div>
      </motion.div>
      <motion.div 
        whileInView={{x: [-100, 0], opacity:[0, 1]}}
        transition={{duration: 0.8}}
      >
        <div className="app__PostDetail-body">
          {post.body && <PortableText value={post.body} />}
        </div>
      </motion.div>
        
      </div>
    </div>
  );
}

export default PostDetail;
