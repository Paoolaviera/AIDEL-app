import React, { useState } from 'react';
import {
  FlatList,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { DropDownSingle } from '@/main/adapter/react-native/components/common/DropDownSingle';
import { useDropdownOpen } from '@/main/adapter/react-native/hooks/shared/dropDownOpen/useDropdownOpen';
import colors from '@/main/adapter/react-native/theme/colors';
import { InteractiveListRow } from '@/main/adapter/react-native/components/common/InteractiveListRow';
import { Control, FieldValues } from 'react-hook-form';
import { CheckboxSelectionType } from '@/main/domain/enumerate/checkboxSelectionType';

interface Props<T, F extends FieldValues = FieldValues> {
  /** Array of data items to render in the list */
  data: T[];

  /** Function to extract an array of column strings or React Nodes from an item */
  getColumns: (item: T) => (string | React.ReactNode)[];

  /** Labels for column headers displayed at the top */
  columnHeaders?: string[];

  /** Optional function to extract a unique ID from each item for selection */
  getSelectableId?: (item: T) => string;

  /** Optional handler called when an item is pressed (only if not selectable) */
  onItemPress?: (item: T) => void;

  /** Optional custom key extractor for each item (defaults to index) */
  keyExtractor?: (item: T, index: number) => string;

  /** Optional style for the container wrmain/adapter/react-nativeing the entire list */
  containerStyle?: StyleProp<ViewStyle>;

  /** Optional style for the column headers */
  headerTextStyle?: StyleProp<TextStyle>;

  /** Optional style for each text item in rows */
  itemTextStyle?: StyleProp<TextStyle>;

  /** Whether items are selectable via checkboxes */
  selectable?: boolean;

  /** IDs of currently selected items */
  selectedIds?: string[];

  /** Callback when selection changes */
  onSelect?: (selected: string[]) => void;

  /** Current page index (zero-based) */
  currentPage?: number;

  /** Number of items per page */
  pageSize?: number;

  /** Total number of items across all pages */
  totalItems?: number;

  /** Callback when page changes via navigation buttons */
  onPageChange?: (page: number) => void;

  /** Whether the internal FlatList should be scrollable */
  scrollEnable?: boolean;

  /** Optional set of filter inputs rendered above the list for dynamic filtering */
  filterFields?: React.ReactNode;

  /** react-hook-form control object used for internal form elements like page size selector */
  control?: Control<F>;

  /** Border left color of the row when it is selected */
  selectedRowColor?: string;

  /** Border left color of the row when it is not selected (if highlighted) */
  unselectedRowColor?: string;

  /** Whether unselected rows should display a left border color */
  highlightUnselected?: boolean;

  /** If true, data is already paginated by the backend, we don't slice it on the client */
  serverSidePagination?: boolean;

  /** Whether pagination controls should be shown */
  enablePagination?: boolean;

  /** Selection mode: 'page' selects current page items, 'global' selects all data */
  selectAllMode?: CheckboxSelectionType;

  /** Callback triggered when selection mode changes */
  onSelectModeChange?: (mode: CheckboxSelectionType) => void;

  allSelectedGlobalExternal?: boolean;

  onToggleSelectAllGlobalExternal?: () => void;

  /** Whether to force highlight all rows (selected and unselected) */
  forceHighlightAll?: boolean;
}

export function InteractiveList<T>({
  data,
  columnHeaders = [''],
  getColumns,
  getSelectableId = (item: T) => (item as { id: string }).id,
  onItemPress,
  keyExtractor = (_, index) => index.toString(),
  containerStyle,
  headerTextStyle,
  itemTextStyle,
  selectable = false,
  selectedIds = [],
  onSelect,
  enablePagination = false,
  pageSize = 10,
  totalItems = 0,
  currentPage = 1,
  onPageChange,
  scrollEnable = true,
  filterFields,
  selectedRowColor,
  unselectedRowColor,
  highlightUnselected,
  control,
  serverSidePagination = true,
  selectAllMode = CheckboxSelectionType.PAGE,
  onSelectModeChange,
  allSelectedGlobalExternal = false,
  onToggleSelectAllGlobalExternal,
  forceHighlightAll = false,
}: Props<T>) {
  const [showFilters, setShowFilters] = useState(false);
  const { open: pageSizeOpen, setOpen: setPageSizeOpen } =
    useDropdownOpen(false);

  const pageSizeOptions = [5, 10, 20, 50, 100, 200, 500].map(
    numberOfElements => ({
      label: `${numberOfElements}`,
      value: numberOfElements,
    })
  );

  const allSelectedGlobalInClient =
    data.length > 0 &&
    data.every(item => selectedIds.includes(getSelectableId(item)));

  const allItemsIdsInCurrentPage = (
    serverSidePagination
      ? data
      : typeof currentPage === 'number' && typeof pageSize === 'number'
        ? data.slice(currentPage * pageSize, currentPage * pageSize + pageSize)
        : data
  ).map(item => getSelectableId(item));

  const allSelectedInCurrentPage =
    allItemsIdsInCurrentPage.length > 0 &&
    allItemsIdsInCurrentPage.every(id => selectedIds.includes(id));

  const toggleSelectAllPage = () => {
    toggleSelectAllData(allItemsIdsInCurrentPage);
  };

  const toggleSelectAllData = (idsToSelect: string[]) => {
    if (!onSelect) return;

    const allSelected =
      idsToSelect.length > 0 &&
      idsToSelect.every(id => selectedIds.includes(id));

    if (allSelected) {
      const newSelected = selectedIds.filter(id => !idsToSelect.includes(id));
      onSelect(newSelected);
    } else {
      const newSelected = Array.from(new Set([...selectedIds, ...idsToSelect]));
      onSelect(newSelected);
    }
  };

  const handleMainCheckboxPress = () => {
    if (selectAllMode === CheckboxSelectionType.PAGE) {
      toggleSelectAllPage();
    } else {
      if (!serverSidePagination) {
        const allIds = data.map(item => getSelectableId(item));
        toggleSelectAllData(allIds);
      } else {
        onToggleSelectAllGlobalExternal?.();
      }
    }
  };

  const paginatedData = serverSidePagination
    ? data
    : typeof currentPage === 'number' && typeof pageSize === 'number'
      ? data.slice(currentPage * pageSize, currentPage * pageSize + pageSize)
      : data;

  if (totalItems === 0 && serverSidePagination === false)
    totalItems = data.length;

  if (data.length === 0) {
    return (
      <View style={[styles.container, containerStyle]}>
        {filterFields && (
          <>
            <TouchableOpacity
              style={styles.toggleFiltersButton}
              onPress={() => setShowFilters(prev => !prev)}
            >
              <Text style={styles.toggleFiltersText}>
                {showFilters ? 'Ocultar filtros ▲' : 'Mostrar filtros ▼'}
              </Text>
            </TouchableOpacity>
            {showFilters && (
              <View style={styles.filterFieldsContainer}>{filterFields}</View>
            )}
          </>
        )}
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {'No hay elementos para mostrar.'}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {filterFields && (
        <>
          <TouchableOpacity
            style={styles.toggleFiltersButton}
            onPress={() => setShowFilters(prev => !prev)}
          >
            <Text style={styles.toggleFiltersText}>
              {showFilters ? 'Ocultar filtros ▲' : 'Mostrar filtros ▼'}
            </Text>
          </TouchableOpacity>
          {showFilters && (
            <View style={styles.filterFieldsContainer}>{filterFields}</View>
          )}
        </>
      )}

      {selectable && (
        <View style={styles.selectAllContainer}>
          <TouchableOpacity
            onPress={handleMainCheckboxPress}
            style={styles.headerCheckbox}
          >
            <Text style={styles.checkboxText}>
              {(selectAllMode === CheckboxSelectionType.PAGE &&
                allSelectedInCurrentPage) ||
              (selectAllMode === CheckboxSelectionType.GLOBAL &&
                (serverSidePagination
                  ? allSelectedGlobalExternal
                  : allSelectedGlobalInClient))
                ? '✔'
                : ''}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              const newMode =
                selectAllMode === CheckboxSelectionType.PAGE
                  ? CheckboxSelectionType.GLOBAL
                  : CheckboxSelectionType.PAGE;
              onSelectModeChange?.(newMode);
            }}
            style={styles.modeSelectorButton}
          >
            <Text style={styles.modeSelectorText}>
              Modo:{' '}
              {selectAllMode === CheckboxSelectionType.PAGE
                ? 'Página'
                : 'Global'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.headerContainer}>
        {columnHeaders.map((header, index) => (
          <Text
            key={`header-${index}`}
            style={[styles.headerText, headerTextStyle]}
          >
            {header}
          </Text>
        ))}
      </View>

      <FlatList
        scrollEnabled={scrollEnable}
        data={paginatedData}
        keyExtractor={keyExtractor}
        renderItem={({ item }) => (
          <InteractiveListRow
            item={item}
            getColumns={getColumns}
            getSelectableId={getSelectableId}
            onItemPress={onItemPress}
            selectable={selectable}
            selectedIds={selectedIds}
            onSelect={onSelect}
            itemTextStyle={itemTextStyle}
            selectedRowColor={selectedRowColor}
            unselectedRowColor={unselectedRowColor}
            highlightUnselected={highlightUnselected}
            forceHighlightAll={forceHighlightAll}
          />
        )}
        contentContainerStyle={styles.listContent}
      />

      {enablePagination && (
        <>
          <View style={styles.paginationContainer}>
            <TouchableOpacity
              disabled={currentPage === 0}
              onPress={() => onPageChange?.(currentPage - 1)}
            >
              <Text style={styles.paginationButton}>◀</Text>
            </TouchableOpacity>

            <Text style={styles.paginationText}>
              Página {currentPage + 1} de {Math.ceil(totalItems / pageSize)}
            </Text>

            <TouchableOpacity
              disabled={(currentPage + 1) * pageSize >= totalItems}
              onPress={() => onPageChange?.(currentPage + 1)}
            >
              <Text style={styles.paginationButton}>▶</Text>
            </TouchableOpacity>
          </View>
          <View style={{ paddingHorizontal: 16 }}>
            <Text style={styles.numberOfItemsText}>
              Número de elementos por página
            </Text>
            <DropDownSingle
              name="pageSize"
              items={pageSizeOptions}
              open={pageSizeOpen}
              setOpen={setPageSizeOpen}
              preSelectionMessage="Tamaño"
              control={control}
            />
          </View>
        </>
      )}
      <Text style={styles.totalItemsText}>
        Número total de elementos:{' '}
        <Text style={{ fontWeight: 'bold' }}>{totalItems}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.role.surface,
    borderRadius: 8,
    overflow: 'hidden',
    marginVertical: 10,
  },
  filterFieldsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.role.surface,
  },
  headerContainer: {
    flexDirection: 'row',
    backgroundColor: colors.role.surfaceMuted,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headerCheckboxPlaceholder: {
    width: 22,
    marginRight: 28,
  },
  headerText: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
    color: colors.role.textPrimary,
  },
  listContent: {
    padding: 1,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
    flexWrap: 'wrap',
  },
  paginationButton: {
    fontSize: 18,
    color: colors.role.textPrimary,
  },
  paginationText: {
    fontSize: 14,
    color: colors.role.textPrimary,
  },
  numberOfItemsText: {
    fontSize: 14,
    color: colors.role.textPrimary,
    textAlign: 'left',
    alignSelf: 'flex-start',
  },
  toggleFiltersButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.role.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  toggleFiltersText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.role.textPrimary,
  },
  headerCheckbox: {
    width: 18,
    height: 18,
    marginLeft: 2,
    marginRight: 6,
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
  totalItemsText: {
    marginVertical: 8,
    textAlign: 'center',
    color: 'white',
  },
  selectAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.role.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  modeSelectorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.role.textPrimary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 10,
  },
  modeSelectorText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.role.textPrimary,
    marginRight: 5,
  },
  emptyContainer: {
    padding: 16,
    backgroundColor: colors.role.surface,
    borderRadius: 8,
    marginVertical: 10,
  },

  emptyText: {
    textAlign: 'center',
    color: colors.role.textSecondary,
    fontSize: 16,
  },
});
