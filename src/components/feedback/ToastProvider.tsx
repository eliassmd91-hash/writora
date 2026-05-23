"use client";

import * as React from "react";

import { Toast, ToastVariant, ToastViewport } from "@/components/feedback/Toast";

type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
};

type ToastItem = ToastInput & {
  id: string;
};

type ToastContextValue = {
  toasts: ToastItem[];
  showToast: (toast: ToastInput) => string;
  successToast: (title: string, description?: string) => string;
  errorToast: (title: string, description?: string) => string;
  warningToast: (title: string, description?: string) => string;
  infoToast: (title: string, description?: string) => string;
  dismissToast: (id: string) => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

let toastId = 0;

export function ToastProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const timersRef = React.useRef(new Map<string, number>());

  const dismissToast = React.useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }

    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = React.useCallback(
    ({ title, description, variant = "info", duration = 4000 }: ToastInput) => {
      const id = `toast-${++toastId}`;
      const nextToast: ToastItem = { id, title, description, variant, duration };

      setToasts((current) => [nextToast, ...current].slice(0, 4));

      if (duration > 0) {
        const timer = window.setTimeout(() => {
          dismissToast(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismissToast]
  );

  React.useEffect(() => {
    const timers = timersRef.current;

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const value = React.useMemo<ToastContextValue>(
    () => ({
      toasts,
      showToast,
      successToast: (title, description) =>
        showToast({ title, description, variant: "success" }),
      errorToast: (title, description) =>
        showToast({ title, description, variant: "error" }),
      warningToast: (title, description) =>
        showToast({ title, description, variant: "warning" }),
      infoToast: (title, description) =>
        showToast({ title, description, variant: "info" }),
      dismissToast,
    }),
    [dismissToast, showToast, toasts]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport>
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onClose={dismissToast} />
        ))}
      </ToastViewport>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return context;
}
