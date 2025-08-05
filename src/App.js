import React, { useState, useEffect } from 'react';
import Card from './components/Card';
import './App.css';

function App() {
  const [images, setImages] = useState([]);
  const [clickedImages, setClickedImages] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const fetchImages = () => {
      const newImages = [];
      for (let i = 0; i < 12; i++) {
        const id = Math.floor(Math.random() * 1000);
        newImages.push({
          id: id,
          url: `https://picsum.photos/id/${id}/200`
        });
      }
      setImages(newImages);
    };

    fetchImages();
  }, []);

  const handleClick = (id) => {
    if (clickedImages.includes(id)) {
      alert("Game Over! You clicked the same image twice.");
      setClickedImages([]);
      setScore(0);
    } else {
      setClickedImages([...clickedImages, id]);
      setScore(score + 1);
    }

    // Shuffle the cards
    const shuffled = [...images].sort(() => 0.5 - Math.random());
    setImages(shuffled);
  };

  return (
    <div className="App">
      <h1>🧠 Memory Game</h1>
      <h2>Score: {score}</h2>
      <div className="card-grid">
        {images.map((image) => (
          <Card key={image.id} image={image} onClick={handleClick} />
        ))}
      </div>
    </div>
  );
}

export default App;


