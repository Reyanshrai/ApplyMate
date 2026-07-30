"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertCircle } from "lucide-react";
import type { Toast } from "@/hooks/use-toast";
import { useToastListener } from "@/hooks/use-toast";

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const remove = useToastListener((toast) => {
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, toast.duration || 4000);
    });
    return remove;
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className={`pointer-events-auto rounded-xl border shadow-lg p-4 flex items-start gap-3 ${
              toast.variant === "destructive"
                ? "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
                : "bg-white border-border dark:bg-gray-900 dark:border-gray-700"
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {toast.variant === "destructive" ? (
                <AlertCircle size={16} className="text-red-500" />
              ) : (
                <CheckCircle size={16} className="text-green-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-semibold ${
                  toast.variant === "destructive"
                    ? "text-red-800 dark:text-red-200"
                    : "text-foreground"
                }`}
              >
                {toast.title}
              </p>
              {toast.description && (
                <p
                  className={`text-xs mt-0.5 ${
                    toast.variant === "destructive"
                      ? "text-red-600 dark:text-red-300"
                      : "text-muted-foreground"
                  }`}
                >
                  {toast.description}
                </p>
              )}
            </div>
            <button
              className="shrink-0 text-muted-foreground hover:text-foreground"
              onClick={() =>
                setToasts((prev) => prev.filter((t) => t.id !== toast.id))
              }
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
