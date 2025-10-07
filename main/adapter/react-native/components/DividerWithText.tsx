
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

type Props = { text: string };

const DividerWithText: React.FC<Props> = ({ text }) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.line} />
      <Text style={styles.text}>{text}</Text>
      <View style={styles.line} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.role.border,
  },
  text: {
    color: colors.role.textSecondary, // antes: placeholder
    fontSize: 12,
  },
});

export default DividerWithText;
