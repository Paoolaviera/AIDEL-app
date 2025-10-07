import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextStyle,
  StyleProp,
} from 'react-native';
import colors from '@/main/adapter/react-native/theme/colors';

interface Props<T> {
  /** The item to be rendered in the row */
  item: T;

  /** Function that returns the content of the columns for the given item */
  getColumns: (item: T) => (string | React.ReactNode)[];

  /** Function that returns the unique ID of the item used for selection tracking */
  getSelectableId: (item: T) => string;

  /** Callback executed when a non-selectable row is pressed */
  onItemPress?: (item: T) => void;

  /** Whether the row supports selection (displays a checkbox) */
  selectable: boolean;

  /** List of currently selected item IDs */
  selectedIds: string[];

  /** Callback triggered when the selection is toggled */
  onSelect?: (selected: string[]) => void;

  /** Custom styles for the text inside each column */
  itemTextStyle?: StyleProp<TextStyle>;

  /** Optional function to generate keys for each column (useful for dynamic lists) */
  getColumnsKey?: (index: number) => string;

  /** Background color when the row is selected */
  selectedRowColor?: string;

  /** Background color or highlight color when the row is not selected (if highlighting unselected) */
  unselectedRowColor?: string;

  /** Whether to visually highlight unselected rows with `unselectedRowColor` */
  highlightUnselected?: boolean;

  /** Whether to force highlight all rows (selected and unselected) */
  forceHighlightAll?: boolean;
}

export function InteractiveListRow<T>({
  item,
  getColumns,
  getSelectableId,
  onItemPress,
  selectable,
  selectedIds,
  onSelect,
  itemTextStyle,
  getColumnsKey = i => `col-${i}`,
  selectedRowColor = colors.role.accent,
  unselectedRowColor = colors.role.danger,
  highlightUnselected = false,
  forceHighlightAll = false,
}: Props<T>) {
  const id = getSelectableId(item);
  const columns = getColumns(item);
  const isSelected = selectedIds.includes(id);

  const borderColor = (() => {
    if (isSelected) return selectedRowColor;
    if (forceHighlightAll) return unselectedRowColor; // 🔴 fuerza borde rojo
    if (highlightUnselected) return unselectedRowColor;
    return 'transparent';
  })();

  const toggleSelect = () => {
    if (!onSelect) return;
    const updated = isSelected
      ? selectedIds.filter(itemId => itemId !== id)
      : [...selectedIds, id];
    onSelect(updated);
  };

  return (
    <View>
      <TouchableOpacity
        style={[
          styles.itemContainer,
          {
            paddingLeft: 12,
            borderLeftWidth: 4,
            borderLeftColor: borderColor,
          },
        ]}
        onPress={() => {
          if (selectable) toggleSelect();
          else if (onItemPress) onItemPress(item);
        }}
      >
        {selectable && (
          <View style={styles.checkboxBox}>
            <Text style={styles.checkboxText}>{isSelected ? '✔' : ''}</Text>
          </View>
        )}
        {columns.map((content, index) => (
          <View
            key={getColumnsKey(index)}
            style={{ flex: 1, alignItems: 'center' }}
          >
            {typeof content === 'string' ? (
              <Text style={[styles.itemText, itemTextStyle]} numberOfLines={2}>
                {content}
              </Text>
            ) : (
              content
            )}
          </View>
        ))}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: colors.role.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 12,
    paddingRight: 16,
    alignItems: 'center',
  },
  itemSelected: {
    backgroundColor: colors.role.surface,
    borderLeftWidth: 4,
    borderLeftColor: colors.role.accent,
  },
  checkboxBox: {
    width: 18,
    height: 18,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.role.textPrimary,
    borderRadius: 4,
  },
  checkboxText: {
    fontSize: 10,
    color: colors.role.textPrimary,
  },
  itemText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    color: colors.role.textPrimary,
    marginHorizontal: 2,
  },
});
