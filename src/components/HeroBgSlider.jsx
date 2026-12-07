
import React from 'react';

import abi1 from '../assets/abi1.png';
import abi2 from '../assets/abi2.png';
import abi3 from '../assets/abi3.png';
import abi4 from '../assets/abi4.png';

const slides = [abi1, abi2, abi3, abi4];

export default function HeroBgSlider() {
  return (
    <div className="page-hero-bg" aria-hidden="true">
      <div className="phb-track">
        {slides.map((src, i) => (
          <div className="phb-slide" key={i}>
            <img
              src={src}
              alt=""
              className="phb-image"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
