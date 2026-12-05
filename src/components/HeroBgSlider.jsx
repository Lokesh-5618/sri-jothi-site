
import React from 'react';
import abi1 from '../assets/abi1.png';

const slides = [
  { src: abi1, alt: 'Sri Jothi Traders warehouse and operations' },
  { label: 'Image 2' },
  { label: 'Image 3' },
  { label: 'Image 4' }
];


export default function HeroBgSlider() {
  return (
    <div className="page-hero-bg" aria-hidden="true">
      <div className="phb-track">
        {[...slides, ...slides].map((slide, i) => (
          <div className="phb-slide" key={i}>
            {slide.src ? (
              <img
                src={slide.src}
                alt=""
                className="phb-image"
              />
            ) : (
              <span>{slide.label}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
