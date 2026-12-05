
import React from 'react';

import abi1 from '../assets/abi1.png';
import abi2 from '../assets/abi2.png';
import abi3 from '../assets/abi3.png';
import abi4 from '../assets/abi4.png';

const slides = [
  { src: abi1 },
  { src: abi2 },
  { src: abi3 },
  { src: abi4 }
];

export default function HeroBgSlider() {
  return (
    <div className="page-hero-bg" aria-hidden="true">
      <div className="phb-track">
        {[...slides, ...slides].map((slide, i) => (
          <div className="phb-slide" key={i}>
            <img
              src={slide.src}
              alt=""
              className="phb-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
