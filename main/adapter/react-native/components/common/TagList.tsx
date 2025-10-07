import React from 'react';
import { View } from 'react-native';
import { AppInput } from './AppInput';

interface TagListProps {
  items: string[];
  labelPrefix?: string;
}

export const TagList: React.FC<TagListProps> = ({
  items,
  labelPrefix = '',
}) => {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {items.map((item, index) => (
        <View key={`${item}-${index}`}>
          <AppInput
            name={`${labelPrefix}-${index}`}
            externalValue={item}
            editable={false}
            contentStyle={{ borderColor: 'white' }}
          />
        </View>
      ))}
    </View>
  );
};
