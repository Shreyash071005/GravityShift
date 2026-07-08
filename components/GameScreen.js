import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Pressable, Dimensions, Animated } from 'react-native';
import { useAudioPlayer } from 'expo-audio';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const PLAYER_SIZE = 40;
const PLAYER_X = SCREEN_WIDTH / 2 - PLAYER_SIZE / 2;
const OBSTACLE_WIDTH = 30;
const PARTICLE_COUNT = 10;

const GRAVITY_FORCE = 0.03;
const MAX_VELOCITY = 3.5;
const OBSTACLE_SPEED = 0.9;
const OBSTACLE_SPACING = 350;
const GAP_HEIGHT = 300;

let obstacleIdCounter = 0;

function createObstacle(xPosition) {
  obstacleIdCounter += 1;
  const gapTop = Math.random() * (SCREEN_HEIGHT - GAP_HEIGHT - 100) + 50;
  return { id: obstacleIdCounter, x: xPosition, gapTop, passed: false };
}

function createParticles() {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    anim: new Animated.ValueXY({ x: 0, y: 0 }),
    opacity: new Animated.Value(1),
    angle: (Math.PI * 2 * i) / PARTICLE_COUNT,
  }));
}

export default function GameScreen({ onGameOver, highScore }) {
  const [playerY, setPlayerY] = useState(SCREEN_HEIGHT / 2);
  const [score, setScore] = useState(0);
  const [obstacles, setObstacles] = useState([
    createObstacle(SCREEN_WIDTH + 100),
    createObstacle(SCREEN_WIDTH + 100 + OBSTACLE_SPACING),
  ]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [particles, setParticles] = useState(null);
  const [particlePos, setParticlePos] = useState({ x: 0, y: 0 });

  const velocityRef = useRef(0);
  const gravityDirectionRef = useRef(1);
  const frameRef = useRef(null);
  const playerYRef = useRef(playerY);
  const gameOverRef = useRef(false);
  const gameStartedRef = useRef(false);

  const flipPlayer = useAudioPlayer(require('../assets/sounds/flip.mp3'));
  const gameOverPlayer = useAudioPlayer(require('../assets/sounds/gameover.mp3'));

  useEffect(() => {
    playerYRef.current = playerY;
  }, [playerY]);

  useEffect(() => {
    if (countdown <= 0) {
      gameStartedRef.current = true;
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 800);
    return () => clearTimeout(timer);
  }, [countdown]);

  useEffect(() => {
    const loop = () => {
      if (gameOverRef.current || !gameStartedRef.current) {
        frameRef.current = requestAnimationFrame(loop);
        return;
      }

      velocityRef.current += GRAVITY_FORCE * gravityDirectionRef.current;

      if (velocityRef.current > MAX_VELOCITY) velocityRef.current = MAX_VELOCITY;
      if (velocityRef.current < -MAX_VELOCITY) velocityRef.current = -MAX_VELOCITY;

      let nextPlayerY = playerYRef.current + velocityRef.current;

      if (nextPlayerY < 0) {
        nextPlayerY = 0;
        velocityRef.current = 0;
      }
      if (nextPlayerY > SCREEN_HEIGHT - PLAYER_SIZE) {
        nextPlayerY = SCREEN_HEIGHT - PLAYER_SIZE;
        velocityRef.current = 0;
      }

      setPlayerY(nextPlayerY);

      setObstacles((prevObstacles) => {
        const moved = prevObstacles.map((obs) => ({ ...obs, x: obs.x - OBSTACLE_SPEED }));
        const stillOnScreen = moved.filter((obs) => obs.x > -OBSTACLE_WIDTH);

        while (stillOnScreen.length < 2) {
          const lastX = stillOnScreen.length
            ? Math.max(...stillOnScreen.map((o) => o.x))
            : SCREEN_WIDTH;
          stillOnScreen.push(createObstacle(lastX + OBSTACLE_SPACING));
        }

        for (const obs of stillOnScreen) {
          const playerLeft = PLAYER_X;
          const playerRight = PLAYER_X + PLAYER_SIZE;
          const playerTop = nextPlayerY;
          const playerBottom = nextPlayerY + PLAYER_SIZE;
          const obsLeft = obs.x;
          const obsRight = obs.x + OBSTACLE_WIDTH;
          const horizontalOverlap = playerRight > obsLeft && playerLeft < obsRight;

          if (horizontalOverlap) {
            const hitsTopBar = playerTop < obs.gapTop;
            const hitsBottomBar = playerBottom > obs.gapTop + GAP_HEIGHT;

            if ((hitsTopBar || hitsBottomBar) && !gameOverRef.current) {
              gameOverRef.current = true;
              setParticlePos({ x: PLAYER_X + PLAYER_SIZE / 2, y: nextPlayerY + PLAYER_SIZE / 2 });
              setParticles(createParticles());
              setIsGameOver(true);

              try {
                gameOverPlayer.seekTo(0);
                gameOverPlayer.play();
              } catch (e) {
                console.log('Game over sound failed to play:', e);
              }
            }
          }

          if (!obs.passed && obs.x + OBSTACLE_WIDTH < PLAYER_X) {
            obs.passed = true;
            setScore((prev) => prev + 1);
          }
        }

        return stillOnScreen;
      });

      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  useEffect(() => {
    if (!particles) return;

    const animations = particles.map((p) => {
      const distance = 80;
      const targetX = Math.cos(p.angle) * distance;
      const targetY = Math.sin(p.angle) * distance;

      return Animated.parallel([
        Animated.timing(p.anim, {
          toValue: { x: targetX, y: targetY },
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(p.opacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]);
    });

    Animated.parallel(animations).start();
  }, [particles]);

  const flipGravity = () => {
    if (gameOverRef.current || !gameStartedRef.current) return;
    gravityDirectionRef.current *= -1;

    try {
      flipPlayer.seekTo(0);
      flipPlayer.play();
    } catch (e) {
      console.log('Flip sound failed to play:', e);
    }
  };

  const isNewHighScore = score > highScore;

  if (isGameOver) {
    return (
      <View style={styles.container}>
        {particles && (
          <View
            style={[styles.particleContainer, { left: particlePos.x, top: particlePos.y }]}
            pointerEvents="none"
          >
            {particles.map((p) => (
              <Animated.View
                key={p.id}
                style={[
                  styles.particle,
                  {
                    opacity: p.opacity,
                    transform: p.anim.getTranslateTransform(),
                  },
                ]}
              />
            ))}
          </View>
        )}

        <Text style={styles.gameOverTitle}>Game Over</Text>
        <Text style={styles.finalScore}>Score: {score}</Text>
        {isNewHighScore && <Text style={styles.newBest}>🎉 New Best!</Text>}
        <Pressable
          style={({ pressed }) => [styles.retryButton, pressed && styles.retryButtonPressed]}
          onPress={() => onGameOver(score)}
        >
          <Text style={styles.retryButtonText}>BACK TO HOME</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable style={styles.container} onPress={flipGravity}>
      <Text style={styles.scoreText}>Score: {score}</Text>

      {countdown > 0 && (
        <View style={styles.countdownOverlay} pointerEvents="none">
          <Text style={styles.countdownText}>{countdown}</Text>
        </View>
      )}

      <View style={[styles.player, { top: playerY, left: PLAYER_X }]} />

      {obstacles.map((obs) => (
        <React.Fragment key={obs.id}>
          <View style={[styles.obstacle, { left: obs.x, top: 0, height: obs.gapTop }]} />
          <View
            style={[
              styles.obstacle,
              {
                left: obs.x,
                top: obs.gapTop + GAP_HEIGHT,
                height: SCREEN_HEIGHT - (obs.gapTop + GAP_HEIGHT),
              },
            ]}
          />
        </React.Fragment>
      ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0F1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  player: {
    position: 'absolute',
    width: PLAYER_SIZE,
    height: PLAYER_SIZE,
    backgroundColor: '#5B6CFF',
    borderRadius: 8,
  },
  obstacle: {
    position: 'absolute',
    width: OBSTACLE_WIDTH,
    backgroundColor: '#E85D75',
    borderRadius: 4,
  },
  countdownOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  countdownText: {
    fontSize: 90,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  gameOverTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  finalScore: {
    fontSize: 20,
    color: '#8A8FA3',
    marginBottom: 10,
  },
  newBest: {
    fontSize: 18,
    color: '#FFD75E',
    marginBottom: 30,
  },
  retryButton: {
    backgroundColor: '#5B6CFF',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
  },
  retryButtonPressed: {
    backgroundColor: '#4552CC',
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  particleContainer: {
    position: 'absolute',
    width: 0,
    height: 0,
  },
  particle: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E85D75',
    marginLeft: -4,
    marginTop: -4,
  },
});