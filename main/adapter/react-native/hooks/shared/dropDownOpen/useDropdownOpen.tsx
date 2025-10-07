import { useState, useCallback } from 'react';

export function useDropdownOpen(initial = false) {
  const [open, setOpen] = useState(initial);

  const toggle = useCallback(() => setOpen(o => !o), []);
  const openDropdown = useCallback(() => setOpen(true), []);
  const closeDropdown = useCallback(() => setOpen(false), []);

  return { open, setOpen, toggle, openDropdown, closeDropdown };
}
