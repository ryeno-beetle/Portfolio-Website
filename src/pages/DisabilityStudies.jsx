import { useState } from 'react';
import '../index.css';
import './Pages.css';
import imgPlaygroundPoster from '../assets/playground-poster.jpg';
import reflection1 from '../assets/DisabilityStudies_Reflection1.pdf';
import reflection2 from '../assets/DisabilityStudies_Reflection2.pdf';
import reflection3 from '../assets/DisabilityStudies_Final_Reflection.pdf';

function DisabilityStudies() {

  return (
    <>
        <div className="project-block">
            <a href={reflection3} target="_blank" rel="noopener noreferrer">
                <h1 className="title">An Introduction to Crip Time</h1>
            </a>
            <a href={reflection2} target="_blank" rel="noopener noreferrer">
                <h1 className="title">Capitalism in the Medical and Social Models of Disability</h1>
            </a>
            <a href={reflection1} target="_blank" rel="noopener noreferrer">
                <h1 className="title">Max Caufield as Supercrip in <i>Life is Strange</i></h1>
            </a>
        </div>
    </>
  );
}

export default DisabilityStudies;
