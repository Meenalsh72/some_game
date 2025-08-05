import React from 'react';
import './Card.css';

function Card({ image, onClick }) {
  return (
    <div className="card" onClick={() => onClick(image.id)}>
      <img src={image.url} alt="memory" />
    </div>
  );
}

export default Card;
