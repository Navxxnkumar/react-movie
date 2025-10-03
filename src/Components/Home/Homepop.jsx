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
import avtar from '../../Assets/Avatar.png'
import frozen from '../../Assets/Frozen.png'
import iceage from '../../Assets/Iceage.png'
import Bossbaby from '../../Assets/Bossbaby.png'
import Twilight from '../../Assets/Twilight.png'
import Wednesday from '../../Assets/Wednesday.webp'
import god from '../../Assets/god.png'
import Spidderman from '../../Assets/Spiderman.png'
import godzilla1 from '../../Assets/godzilla1.png'
import godzilla2 from '../../Assets/godzilla2.png'
import Narasimha from '../../Assets/Narasimha.webp'
import Rednotice from '../../Assets/Rednotice.png'
import Fallforme from '../../Assets/Fallforme.webp'

const Homepop = () => {
  const images = [
    happy,
    Afewgoodmen,
    grind,
    Junglecruise,
    Deathproof,
    Titanic,
    Saiyaara,
    Pilpfiction,
    Spidderman2,
    frozen,
    avtar,
    iceage,
    Bossbaby,
    Deathproof,
    Twilight,
    Wednesday,
    god,
    Spidderman,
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

  return (
    <div className="container">
      <h2>Popular Movies</h2>
      <div className="grid-container">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`img-${index}`}
            className="grid-image"
          />
        ))}
      </div>
    </div>
  );
};

export default Homepop;
