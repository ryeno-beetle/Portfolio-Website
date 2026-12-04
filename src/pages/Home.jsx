import { useState } from 'react'
import imgMe from '../assets/photo_of_me.JPG';

function Home() {

  return (
    <>
      <div className="project-block">
        <h1 className="title">Rye Donaldson</h1>
        <img className="little-img" src={imgMe} alt="Image of a 20 year old white man at night, looking up and holding a sparkler in front of his face."></img>
        <p>Hello! I'm a junior at University of California, Santa Cruz.</p>
        <p>I'm majoring in <strong>Computer Science: Computer Game Design</strong>, and "unnoficially minoring" in <strong>Disability Studies</strong> (UCSC has no programs for this, but I'm taking lots of classes which will have similar learning outcomes).</p>
        <p>I'm really interested in digital accessibility and assistive technology, and more generally, studying the ways technology impacts different groups of people.</p>
        <p>Feel free to contact me at rye.donaldson@gmail.com!</p>
      </div>
    </>
  );
}

export default Home;
