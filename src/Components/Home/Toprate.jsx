import React from 'react';
import './Home.css';
import Afewgoodmen from '../../Assets/Afewgoodmen.png'
import happy from '../../Assets/happy.png'
import grind from '../../Assets/grind.png'
import Junglecruise from '../../Assets/Junglecruise.png'
import Deathproof from '../../Assets/Deathproof.png'
import Titanic from '../../Assets/Titanic.png'
import Saiyaara from '../../Assets/Saiyaara.webp'
import Pilpfiction from '../../Assets/Pulpfiction.png'
import Spidderman2 from '../../Assets/Spiderman2.png'
// import { useNavigate } from 'react-router-dom';
// import Popular from '../Popular/Popular';
const Top = () => {
  // const navigate = useNavigate();
  const images = [
    happy,Afewgoodmen,grind,Junglecruise,Deathproof,Titanic,Saiyaara,Pilpfiction,Spidderman2
  ];
//  const handleClick = (id) => {
//     navigate('/data');
//   };
  return (
    <div className="container">
      <h2>TOP RATED MOVIES</h2>
      <div className="grid-container">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`img-${index}`}
            className="grid-image"
            //  onClick={() => handleClick(img.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Top;
