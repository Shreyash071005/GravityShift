import React from 'react';
import { StyleSheet, Text, View, Pressable, StatusBar } from 'react-native';

export default function HomeScreen({ onStartGame, onHowToPlay, highScore }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Gravity Shift</Text>

      <Text style={styles.highScoreLabel}>BEST SCORE</Text>
      <Text style={styles.highScoreValue}>{highScore}</Text>

      <Pressable
        style={({ pressed }) => [
          styles.startButton,
          pressed && styles.startButtonPressed,
        ]}
        onPress={onStartGame}
      >
        <Text style={styles.startButtonText}>START GAME</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.howToPlayButton,
          pressed && styles.howToPlayButtonPressed,
        ]}
        onPress={onHowToPlay}
      >
        <Text style={styles.howToPlayText}>HOW TO PLAY</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0F1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 40,
  },
  highScoreLabel: {
    fontSize: 13,
    color: '#8A8FA3',
    letterSpacing: 2,
  },
  highScoreValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#5B6CFF',
    marginBottom: 50,
  },
  startButton: {
    backgroundColor: '#5B6CFF',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
  },
  startButtonPressed: {
    backgroundColor: '#4552CC',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  howToPlayButton: {
    marginTop: 18,
    paddingVertical: 12,
    paddingHorizontal: 30,
  },
  howToPlayButtonPressed: {
    opacity: 0.6,
  },
  howToPlayText: {
    color: '#8A8FA3',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
});