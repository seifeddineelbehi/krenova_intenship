import React from "react";

import { Header, About, HomeStory, Team, Testimonials, Footer } from '../container';

function Home() {
  return (
    <>
        <Header />
        <HomeStory />
        <Team />
        <About />
        <Testimonials />
        <Footer />
    </>
  );
}

export default Home;
