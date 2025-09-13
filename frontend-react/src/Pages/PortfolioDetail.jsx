import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PortableText } from "@portabletext/react";
import { client, urlFor } from "../client";
import { motion } from "framer-motion";

import './PortfolioDetail.scss';


function PostDetail() {
  const { id } = useParams();
  const [work, setWork] = useState(null);

  useEffect(() => {
    client.fetch(
        `*[_type == "work" && _id == $_id][0]{
          name,
          date,
          company,
          image,
          problem,
          body
        }`,
        { _id: id }
      ).then((data) => setWork(data));
  }, [id]);
  


  

  if (!work) return <p>Loading...</p>;

  return (
    <div className="app__PortfolioDetail">

      <div className="port-header">
        <div className="header1">
      <h1 className="app__PortfolioDetail-title">{work.name}</h1>
      <p className="app__PortfolioDetail-date" >{work.date}</p>
      </div>
      <p className="app__PortfolioDetail-company" >Project made for :  <h3>{work.company}</h3></p>
      </div>
      <div className="big-section">
        <div className="content">
          <motion.div 
            whileInView={{x: [100, 0], opacity:[0, 1]}}
            transition={{duration: 0.8}}
          >
            <p className="app__PortfolioDetail-prob" >{work.problem}</p>
          </motion.div>
          <motion.div 
            whileInView={{x: [-100, 0], opacity:[0, 1]}}
            transition={{duration: 0.8}}
          > 
          <img className="app__PortfolioDetail-img" src={urlFor(work.image)} alt={work.name} />
          </motion.div>
        </div>

        <motion.div 
          whileInView={{y: [100, 0], opacity:[0, 1]}}
          transition={{duration: 0.8}}
        > 
        <div className="body">
          <div className="app__PortfolioDetail-body">
            {work.body && <PortableText value={work.body} />}
          </div>
        </div>
        </motion.div>
      </div>
      
    </div>
  );
}

export default PostDetail;
