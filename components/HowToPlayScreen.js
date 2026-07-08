import React from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';

export default function HowToPlayScreen({ onBack }) {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>How to Play</Text>

        {/* STEP 1: Tap to flip gravity */}
        <View style={styles.stepBox}>
          <Text style={styles.stepTitle}>1. Tap to Flip Gravity</Text>

          <View style={styles.diagramBox}>
            <View style={styles.flipDiagramRow}>
              <View style={styles.flipColumn}>
                <Text style={styles.arrowText}>⬇️</Text>
                <View style={styles.miniPlayer} />
                <Text style={styles.diagramLabel}>Falling</Text>
              </View>

              <Text style={styles.tapIcon}>👆</Text>

              <View style={styles.flipColumn}>
                <View style={styles.miniPlayer} />
                <Text style={styles.arrowText}>⬆️</Text>
                <Text style={styles.diagramLabel}>Rising</Text>
              </View>
            </View>
          </View>

          <Text style={styles.stepText}>
            Tap anywhere on screen. Your player instantly switches direction —
            falling becomes rising, and rising becomes falling.
          </Text>
        </View>

        {/* STEP 2: Avoid obstacles */}
        <View style={styles.stepBox}>
          <Text style={styles.stepTitle}>2. Fly Through the Gap</Text>

          <View style={styles.diagramBox}>
            <View style={styles.obstacleDemoRow}>
              <View style={styles.obstacleDemoBarTop} />
              <View style={styles.gapArea}>
                <View style={styles.miniPlayerSmall} />
              </View>
              <View style={styles.obstacleDemoBarBottom} />
            </View>
          </View>

          <Text style={styles.stepText}>
            Red bars scroll in from the right. Steer your player into the
            gap between the top and bottom bar — don't touch either one.
          </Text>
        </View>

        {/* STEP 3: Scoring */}
        <View style={styles.stepBox}>
          <Text style={styles.stepTitle}>3. Score Points</Text>

          <View style={styles.diagramBox}>
            <View style={styles.scoreDemoRow}>
              <View style={styles.miniPlayer} />
              <Text style={styles.arrowRight}>➡️</Text>
              <View style={styles.scorePill}>
                <Text style={styles.scorePillText}>+1</Text>
              </View>
            </View>
          </View>

          <Text style={styles.stepText}>
            Every obstacle you successfully pass through adds +1 to your
            score. Try to beat your best score each run!
          </Text>
        </View>

        {/* STEP 4: Game Over */}
        <View style={styles.stepBox}>
          <Text style={styles.stepTitle}>4. Game Over</Text>

          <View style={styles.diagramBox}>
            <View style={styles.collisionRow}>
              <View style={styles.miniPlayer} />
              <Text style={styles.collisionIcon}>💥</Text>
              <View style={styles.obstacleDemoBarTop} />
            </View>
          </View>

          <Text style={styles.stepText}>
            Touching a red bar ends your run. You'll see your final score
            and can tap Retry to start over immediately.
          </Text>
        </View>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [
          styles.backButton,
          pressed && styles.backButtonPressed,
        ]}
        onPress={onBack}
      >
        <Text style={styles.backButtonText}>BACK</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0F1A',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 24,
    textAlign: 'center',
  },
  stepBox: {
    backgroundColor: '#161925',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  stepText: {
    fontSize: 14,
    color: '#8A8FA3',
    lineHeight: 20,
    marginTop: 12,
  },

  diagramBox: {
    backgroundColor: '#0D0F1A',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Step 1 diagram: flip gravity
  flipDiagramRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  flipColumn: {
    alignItems: 'center',
    width: 80,
  },
  arrowText: {
    fontSize: 24,
  },
  tapIcon: {
    fontSize: 30,
  },
  miniPlayer: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#5B6CFF',
    marginVertical: 6,
  },
  diagramLabel: {
    fontSize: 12,
    color: '#8A8FA3',
  },

  // Step 2 diagram: obstacle gap
  obstacleDemoRow: {
    alignItems: 'center',
    width: '100%',
  },
  obstacleDemoBarTop: {
    width: 28,
    height: 40,
    backgroundColor: '#E85D75',
    borderRadius: 4,
  },
  obstacleDemoBarBottom: {
    width: 28,
    height: 40,
    backgroundColor: '#E85D75',
    borderRadius: 4,
  },
  gapArea: {
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  miniPlayerSmall: {
    width: 26,
    height: 26,
    borderRadius: 5,
    backgroundColor: '#5B6CFF',
  },

  // Step 3 diagram: scoring
  scoreDemoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  arrowRight: {
    fontSize: 22,
  },
  scorePill: {
    backgroundColor: '#5B6CFF',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  scorePillText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },

  // Step 4 diagram: collision
  collisionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  collisionIcon: {
    fontSize: 28,
  },

  backButton: {
    backgroundColor: '#5B6CFF',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  backButtonPressed: {
    backgroundColor: '#4552CC',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
});