import { useState } from 'react';
import '../index.css';
import './Pages.css';
import imgPlaygroundPoster from '../assets/playground-poster.jpg';
import reflection1 from '../assets/DisabilityStudies_Reflection1.pdf';
function DisabilityStudies() {

  return (
    <>
        <div className="project-block">
            <a href={reflection1}><h1 className="title">Max Caufield as Supercrip in <i>Life is Strange</i></h1></a>
        </div>
    </>
  );
}

export default DisabilityStudies;
