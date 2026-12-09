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
            <h1 className='title'>Essays from my Disability Studies class...</h1>
            <ul>
                <li><a href={reflection3} target="_blank" rel="noopener noreferrer">
                    <p>An Introduction to Crip Time</p>
                </a></li>
                <li><a href={reflection2} target="_blank" rel="noopener noreferrer">
                    <p>Capitalism in the Medical and Social Models of Disability</p>
                </a></li>
                <li><a href={reflection1} target="_blank" rel="noopener noreferrer">
                    <p>Max Caufield as Supercrip in <i>Life is Strange</i></p>
                </a></li>
            </ul>
        </div>
    </>
  );
}

export default DisabilityStudies;
