import { StyleSheet } from 'react-native';
import colors from '@/main/adapter/react-native/theme/colors';

export const formStyles = StyleSheet.create({
  title: {
    fontSize: 20,
    alignSelf: 'center',
    fontWeight: '600',
    color: colors.role.textPrimary,
    marginBottom: 10,
  },
  loadingIndicator: {
    marginTop: 12,
    alignSelf: 'center',
    color: colors.role.accent,
  },
  container: {
    gap: 16,
    padding: 16,
  },
  scrollView: {
    backgroundColor: colors.role.background,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.role.textPrimary,
    marginBottom: 4,
    marginLeft: 8,
  },
  labelAreaText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.role.textPrimary,
    marginBottom: 4,
    alignSelf: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 28,
    borderColor: colors.role.border,
    color: colors.role.textPrimary,
    backgroundColor: colors.role.surface,
    padding: 1,
    fontSize: 16,
  },
  inputWithError: {
    backgroundColor: colors.role.surface,
    borderWidth: 1,
    borderRadius: 28,
    borderColor: 'red',
    padding: 1,
    fontSize: 16,
  },
  inputContainer: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: 10,
  },
  inputVariant: {
    borderWidth: 1,
    borderRadius: 28,
    borderColor: colors.role.border,
    color: colors.role.textPrimary,
    backgroundColor: colors.role.surface,
    marginVertical: 10,
    fontSize: 16,
  },
  outline: {
    borderRadius: 28,
  },
  placeholder: {
    color: colors.role.textSecondary,
  },
  preSelectionMessage: {
    color: colors.role.textSecondary,
  },
  errorText: {
    color: colors.role.danger,
    fontSize: 12,
    marginTop: 4,
  },
  dropdownContainer: {
    borderColor: colors.role.border,
    borderWidth: 1,
    borderRadius: 28,
    backgroundColor: colors.role.surface,
    paddingBlock: 10,
  },
  dropdownText: {
    color: colors.role.textPrimary,
    padding: 6,
    fontSize: 16,
    backgroundColor: colors.role.surface,
  },
  listParentContainerStyle: {
    backgroundColor: colors.role.surface
,
  },
  modalContentContainerStyle: {
    gap: 16,
    padding: 16,
    backgroundColor: colors.role.surface,
  },
  formItem: {
    marginVertical: 4,
  },
  error: {
    color: colors.role.danger,
  },
  creationButtonContainer: {
    backgroundColor: colors.role.primary,
    elevation: 6,
  },
  updateButtonContainer: {
    backgroundColor: colors.role.secondary,
    elevation: 6,
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  deletionButtonContainer: {
    backgroundColor: colors.role.danger,
    elevation: 6,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignSelf: 'flex-start',
  },
  button: {
    backgroundColor: colors.role.primary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 28,
    alignItems: 'center',
    marginBottom: 8,
    marginVertical: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonText: {
    color: colors.role.textPrimary,
  },
  singleButtonCentered: {
    alignSelf: 'center',
    width: '60%',
  },
});

export const loadingScreenStyles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  error: { color: 'red' },
});
