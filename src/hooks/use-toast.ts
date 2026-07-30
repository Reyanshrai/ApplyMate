// Simple toast hook using browser notifications + DOM-based toasts
// Compatible with our Toaster component

import { useState, useCallback } from "react";

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "destructive";
  duration?: number;
}

// Global event bus for toasts
const listeners: ((toast: Toast) => void)[] = [];

function emitToast(toast: Toast) {
  listeners.forEach((l) => l(toast));
}

export function useToast() {
  const toast = useCallback(
    ({
      title,
      description,
      variant = "default",
      duration = 4000,
    }: Omit<Toast, "id">) => {
      const id = Math.random().toString(36).slice(2);
      emitToast({ id, title, description, variant, duration });
    },
    []
  );

  return { toast };
}

export function useToastListener(callback: (toast: Toast) => void) {
  // Add listener on mount, remove on unmount
  listeners.push(callback);
  return () => {
    const idx = listeners.indexOf(callback);
    if (idx !== -1) listeners.splice(idx, 1);
  };
}
