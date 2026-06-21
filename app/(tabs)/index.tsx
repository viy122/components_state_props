import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CounterDisplay from '@/components/CounterDisplay';

export default function ParentScreen() {
  const [count, setCount] = useState(100);

  const addCount = () => setCount(prev => prev + 1);
  const minusCount = () => setCount(prev => prev - 1);
  const resetCount = () => setCount(100);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.parentCard}>
          <View style={styles.parentBadge}>
            <Text style={styles.parentBadgeText}>PARENT COMPONENT (index.tsx)</Text>
          </View>

          <Text style={styles.parentTitle}>Parent Screen</Text>

          <View style={styles.stateLocker}>
            <Text style={styles.stateLockerLabel}>STATE LOCKER</Text>
            <Text style={styles.stateLockerValue}>count: {count}</Text>
          </View>

          <CounterDisplay
            count={count}
            addCount={addCount}
            minusCount={minusCount}
            resetCount={resetCount}
          />
        </View>

        <Text style={styles.footer}>Buttons → Child calls Parent's functions</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 32,
    paddingBottom: 40,
  },
  parentCard: {
    width: '100%',
    backgroundColor: '#181818',
    borderRadius: 16,
    padding: 24,
    paddingTop: 52,
    alignItems: 'center',
  },
  parentBadge: {
    position: 'absolute',
    top: -14,
    backgroundColor: '#282828',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  parentBadgeText: {
    color: '#B3B3B3',
    fontWeight: '600',
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  parentTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  stateLocker: {
    width: '100%',
    backgroundColor: '#242424',
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  stateLockerLabel: {
    color: '#535353',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  stateLockerValue: {
    color: '#B3B3B3',
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  footer: {
    marginTop: 24,
    color: '#535353',
    fontSize: 12,
    letterSpacing: 0.2,
    textAlign: 'center',
  },
});
