import React from 'react';
import titanic from '../../Assets/Titanic.png'
import luca from '../../Assets/Luca.png'
import squid from '../../Assets/squid-game.png'
import avtar from '../../Assets/Avatar.png'
import wednessday from '../../Assets/Rednotice.png'
import './Home.css'

const Data = () => {
  const movies = [
    {
      img: titanic,
      title: "Titanic",
      description:
        "Incorporating both historical and fictionalized aspects, it is based on accounts of the sinking of the RMS Titanic, and stars Leonardo DiCaprio and Kate Winslet.",

    },
    {
      img: luca,
      title: "No Time to Die",
      description:
        "Bond has left active service and is enjoying a tranquil life in Jamaica. His peace is short-lived when his old friend Felix Leiter from the CIA turns up asking for help.",

    },  
    {
      img: squid,
      title: "Squid Game",
      description:
        "A musical comedy based on the classic play by Eugène Labiche.",
    },
     {
      img: wednessday,
      title: "Rednotice",
      description:
        "A musical comedy based on the classic play by Eugène Labiche.",
    },
     {
      img: avtar,
      title: "Avatar",
      description:
        "Avatar is a 2009 American epic science fiction film directed, written, produced, and co-edited by James Cameron and starring Sam Worthington, Zoe Saldana",
    },


  ];

  // Child component defined in the same file
  const Summa = ({ movies }) => {
    if (!movies || movies.length === 0) {
      return <div>No movies available...</div>;
    }

    // Pick a random movie
    const randomIndex = Math.floor(Math.random() * movies.length);
    const randomMovie = movies[randomIndex];

    return (
      <div className='hero'>
        <img src={randomMovie.img} className='hero-img' alt=""/>
        <div className='hero-text'>
        <h3>{randomMovie.title}</h3>
        <p>{randomMovie.description}</p>
        <button>play</button>
        </div>
      </div>
    );
  };

  return <Summa movies={movies} />;
};

export default Data;
