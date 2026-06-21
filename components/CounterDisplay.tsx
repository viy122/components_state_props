import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface CounterDisplayProps {
  count: number;
  addCount: () => void;
  minusCount: () => void;
  resetCount: () => void;
}

export default function CounterDisplay({
  count,
  addCount,
  minusCount,
  resetCount,
}: CounterDisplayProps) {
  const holdTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const startHold = (fn: () => void) => {
    fn();
    holdTimeout.current = setTimeout(() => {
      holdInterval.current = setInterval(fn, 80);
    }, 350);
  };

  const stopHold = () => {
    if (holdTimeout.current) clearTimeout(holdTimeout.current);
    if (holdInterval.current) clearInterval(holdInterval.current);
  };

  return (
    <View style={styles.childCard}>
      <View style={styles.childBadge}>
        <Text style={styles.childBadgeText}>CHILD COMPONENT (CounterDisplay.tsx)</Text>
      </View>

      <Text style={styles.childTitle}>Child Component</Text>

      {/* Props data label */}
      <View style={styles.propsRow}>
        <View style={styles.propsLine} />
        <Text style={styles.propsLabel}>⬇ PROPS DATA (Galing sa Parent State)</Text>
        <View style={styles.propsLine} />
      </View>

      {/* Hero number */}
      <View style={styles.countWrapper}>
        <Text style={styles.countNumber}>{count}</Text>
      </View>

      {/* Props function label */}
      <View style={styles.propsRow}>
        <View style={styles.propsLine} />
        <Text style={styles.propsLabel}>⬆ PROPS FUNCTION (Triggers Parent State)</Text>
        <View style={styles.propsLine} />
      </View>

      {/* Buttons */}
      <TouchableOpacity
        style={[styles.btn, styles.btnAdd]}
        onPressIn={() => startHold(addCount)}
        onPressOut={stopHold}
        activeOpacity={0.85}
      >
        <Text style={styles.btnTextPrimary}>Add Count</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.btnMinus]}
        onPressIn={() => startHold(minusCount)}
        onPressOut={stopHold}
        activeOpacity={0.7}
      >
        <Text style={styles.btnTextSecondary}>Minus Count</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.btnReset]}
        onPress={resetCount}
        activeOpacity={0.7}
      >
        <Text style={styles.btnTextMuted}>Reset Count</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  childCard: {
    width: '100%',
    backgroundColor: '#212121',
    borderRadius: 12,
    padding: 24,
    paddingTop: 48,
    alignItems: 'center',
  },
  childBadge: {
    position: 'absolute',
    top: -14,
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  childBadgeText: {
    color: '#B3B3B3',
    fontWeight: '600',
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  childTitle: {
    color: '#B3B3B3',
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 28,
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  propsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 10,
    gap: 10,
  },
  propsLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  propsLabel: {
    color: '#535353',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.8,
    textAlign: 'center',
    flexShrink: 1,
  },
  countWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  countNumber: {
    color: '#1DB954',
    fontSize: 104,
    fontWeight: '900',
    letterSpacing: -4,
    lineHeight: 112,
  },
  btn: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 10,
  },
  btnAdd: {
    backgroundColor: '#1DB954',
  },
  btnMinus: {
    backgroundColor: '#2A2A2A',
  },
  btnReset: {
    backgroundColor: 'transparent',
  },
  btnTextPrimary: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.3,
  },
  btnTextSecondary: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
    letterSpacing: 0.2,
  },
  btnTextMuted: {
    color: '#535353',
    fontWeight: '600',
    fontSize: 15,
    letterSpacing: 0.2,
  },
});
