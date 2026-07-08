import React, { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';
import HowToPlayScreen from './components/HowToPlayScreen';
import useHighScore from './hooks/useHighScore';

export default function App() {
  const [screen, setScreen] = useState('home');
  const { highScore, updateHighScoreIfNeeded } = useHighScore();

  const handleGameOver = (finalScore) => {
    updateHighScoreIfNeeded(finalScore);
    setScreen('home');
  };

  if (screen === 'game') {
    return <GameScreen onGameOver={handleGameOver} highScore={highScore} />;
  }

  if (screen === 'howToPlay') {
    return <HowToPlayScreen onBack={() => setScreen('home')} />;
  }

  return (
    <HomeScreen
      onStartGame={() => setScreen('game')}
      onHowToPlay={() => setScreen('howToPlay')}
      highScore={highScore}
    />
  );
}