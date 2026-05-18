import React, { useState } from 'react';
import { generateMessage } from '../utils/messageGenerator';

interface CardData {
  id: string;
  message: string;
}

export const CardGenerator: React.FC = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [hobby, setHobby] = useState('');
  const [cards, setCards] = useState<CardData[]>([]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && age && hobby) {
      const generatedMessage = generateMessage(name, age, hobby);
      const newCard: CardData = {
        id: Date.now().toString(),
        message: generatedMessage,
      };
      // Add new cards to the top of the stack
      setCards((prevCards) => [newCard, ...prevCards]);
    } else {
      alert('Please fill out all fields to get your card!');
    }
  };

  return (
    <div className="card-generator-container">
      <div className="form-section">
        <form onSubmit={handleGenerate} className="card-form">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter a name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="age">Age:</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter their age"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="hobby">Hobby:</label>
            <input
              type="text"
              id="hobby"
              value={hobby}
              onChange={(e) => setHobby(e.target.value)}
              placeholder="e.g., underwater basket weaving"
              required
            />
          </div>
          <button type="submit" className="generate-btn">Generate Card</button>
        </form>
      </div>

      <div className="cards-section">
        {cards.map((card) => (
          <div key={card.id} className="physical-card">
            <div className="card-left-page">
              <h2>🎉 Happy Birthday! 🎉</h2>
            </div>
            <div className="card-right-page">
              <p>{card.message}</p>
            </div>
          </div>
        ))}
        {cards.length === 0 && (
          <div className="empty-state">
            <p>Fill out the form and click "Generate Card" to see your masterpiece!</p>
          </div>
        )}
      </div>
    </div>
  );
};
