import { useState } from 'react';

export function useSelectedDate(initialDate?: string) {
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(
    initialDate ?? today
  );
  return { selectedDate, setSelectedDate };
}
