import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

type Props = {
  text: string;
  onPress: () => void;
};

export const TextLink: React.FC<Props> = ({ text, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <Text style={styles.link}>{text}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  link: {
    color: '#809eff',
    textDecorationLine: 'underline',
    fontSize: 14,
  },
});
