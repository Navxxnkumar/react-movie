import React, { useEffect, useState } from 'react';
import avtar from '../../Assets/Avatar.png'
import godzilla1 from '../../Assets/godzilla1.png'
import godzilla2 from '../../Assets/godzilla2.png'
import Narasimha from '../../Assets/Narasimha.webp'
import Rednotice from '../../Assets/Rednotice.png'
import Twilight from '../../Assets/Twilight.png'
import Fallforme from '../../Assets/Fallforme.webp'
import god from '../../Assets/god.png'
import Spidderman from '../../Assets/Spiderman.png'
import './Home.css'

const Original = () => {
  const images = [
  godzilla1,
  avtar,
  godzilla2,
  Narasimha,
  Rednotice,
  Twilight,
  Fallforme,
  god,
  Spidderman
  ];

  const visibleCount = 4;
  const interval = 2000; // milliseconds

  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex(prev => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length]);

  const getVisibleImages = () => {
    const visible = [];
    for (let i = 0; i < visibleCount; i++) {
      visible.push(images[(startIndex + i) % images.length]);
    }
    return visible;
  };

  return (
    <div className="container">
      <h2>Trending now</h2>
      <div className="marquee-wrapper">
        {getVisibleImages().map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`img-${idx}`}
            className="marquee-image"
          />
        ))}
      </div>
    </div>
  );
};

export default Original;
