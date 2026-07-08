# Gravity Shift 🎮

A physics-based endless runner built with React Native + Expo — tap to flip gravity and dodge obstacles as long as you can.

## How to Run

1. Clone the repo
   ```bash
   git clone https://github.com/Shreyash071005/GravityShift.git
   cd GravityShift
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the Expo dev server
   ```bash
   npx expo start
   ```

4. Scan the QR code shown in the terminal using the **Expo Go** app (Android/iOS) to run it on your phone.

## How to Play

- Tap **START GAME** on the home screen.
- Tap anywhere on the screen to flip gravity — your player switches between falling and rising.
- Fly through the gaps between the red obstacle bars.
- Every obstacle you pass adds +1 to your score.
- Colliding with an obstacle ends the run and shows your final score, with your best score saved permanently on the device.

## Features

- Custom physics-based gravity-flip movement (no physics engine — built from scratch using `requestAnimationFrame`)
- Procedurally generated scrolling obstacles with collision detection
- Persistent high score storage using AsyncStorage
- Countdown-to-start sequence
- Particle burst animation on collision
- Sound effects for flipping gravity and game over
- Illustrated "How to Play" screen

## Tech Stack

- React Native
- Expo (SDK 54)
- expo-audio
- @react-native-async-storage/async-storage
