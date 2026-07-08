import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HIGH_SCORE_KEY = '@gravity_shift_high_score';

export default function useHighScore() {
  const [highScore, setHighScore] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadHighScore = async () => {
      try {
        const stored = await AsyncStorage.getItem(HIGH_SCORE_KEY);
        if (stored !== null) {
          setHighScore(parseInt(stored, 10));
        }
      } catch (error) {
        console.log('Failed to load high score:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadHighScore();
  }, []);

  const updateHighScoreIfNeeded = useCallback(async (newScore) => {
    if (newScore > highScore) {
      setHighScore(newScore);
      try {
        await AsyncStorage.setItem(HIGH_SCORE_KEY, newScore.toString());
      } catch (error) {
        console.log('Failed to save high score:', error);
      }
    }
  }, [highScore]);

  return { highScore, isLoaded, updateHighScoreIfNeeded };
}