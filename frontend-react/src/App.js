import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Portfolio from "./Pages/Portfolio";
import Blog from "./Pages/Blog";
import StoryPage from "./Pages/StoryPage";
import PostDetail from './Pages/PostDetail';
import PortfolioDetail from './Pages/PortfolioDetail';



import {NavBar} from './components';


function App() {
  return (
    
    <Router>

      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:id" element={<PortfolioDetail />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<PostDetail />} />
        <Route path="/our-story" element={<StoryPage />} />
      </Routes>
    </Router>
  );
}

export default App;
