export const ROLE = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EMPLOYEE: 'employee',
};

export const dateTimeToString = (
  date: Date,
  locale: 'es' | 'en' = 'es'
): string => {
  const dateString = date.toLocaleString(locale === 'es' ? 'es-ES' : 'en-US', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: locale === 'en', // 12h para inglés, 24h para español
  });
  return dateString.replace(',', ''); // Eliminar la coma entre fecha y hora
};

export const dateToString = (
  date: Date,
  locale: 'es' | 'en' = 'es'
): string => {
  return date.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const formatDateTimeShort = (isoString: string): string => {
  const date = new Date(isoString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  return `${day}/${month} ${hours}:${minutes}`;
};

export const formatDateOnly = (date: Date | null): string => {
  if (!date) return '';

  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatDateTime = (dateTime: Date | null) =>
  dateTime
    ? dateTime.toLocaleString('en-GB', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
    : '';

export function formatHourOnly(date: Date): string {
  try {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } catch {
    return '';
  }
}

export const formatMilliseconds = (milliseconds: number): string => {
  // Calcular horas, minutos, segundos y milisegundos
  const hours = Math.floor(milliseconds / (1000 * 60 * 60));
  const remainingAfterHours = milliseconds % (1000 * 60 * 60);

  const minutes = Math.floor(remainingAfterHours / (1000 * 60));
  const remainingAfterMinutes = remainingAfterHours % (1000 * 60);

  const seconds = Math.floor(remainingAfterMinutes / 1000);
  const ms = remainingAfterMinutes % 1000;

  // Formatear cada componente a dos dígitos (excepto milisegundos, que puede ser de 1 a 3 dígitos)
  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');
  const formattedMilliseconds = ms.toString().padStart(3, '0');

  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}:${formattedMilliseconds}`;
};

export function isAdmin(role: string): boolean {
  return role === ROLE.ADMIN;
}

export function isManager(role: string): boolean {
  return role === ROLE.MANAGER;
}

export function isEmployee(role: string): boolean {
  return role === ROLE.EMPLOYEE;
}

import Toast from 'react-native-toast-message';
import { TFunction } from 'i18next';
import { Assignment } from '@kaizten/aidel_core-typescript';

export const showToast = (
  t: TFunction,
  type: 'success' | 'error' | 'warning',
  titleKey: string,
  messageKey: string
) => {
  Toast.hide();
  Toast.show({
    type,
    text1: t(titleKey),
    text2: t(messageKey),
  });
};

export function isEmpty(str: string | null | undefined): boolean {
  return !str || str.trim() === '';
}

export const filterAssignmentsByDate = (
  assignments: Assignment[],
  date: string
): Assignment[] => {
  return assignments.filter(assignment => {
    const assignmentDate = assignment
      .getStartTime()
      .toISOString()
      .split('T')[0];
    return assignmentDate === date;
  });
};

export const sortAssignmentsByStartTime = (
  assignmnets: Assignment[]
): Assignment[] => {
  return assignmnets.sort(
    (a, b) => a.getStartTime().getTime() - b.getStartTime().getTime()
  );
};
