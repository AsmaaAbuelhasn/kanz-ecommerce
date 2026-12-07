
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ToastType = "success" | "error";

type ToastContextValue = {
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const toastId = useRef(0);

  const showToast = useCallback(
    (message: string, type: ToastType) => {
      const id = ++toastId.current;

      setToast({ message, type });

      window.setTimeout(() => {
        if (toastId.current === id) {
          setToast(null);
        }
      }, 4000);
    },
    []
  );

  const showSuccess = useCallback(
    (message: string) => showToast(message, "success"),
    [showToast]
  );

  const showError = useCallback(
    (message: string) => showToast(message, "error"),
    [showToast]
  );

  const isSuccess = toast?.type === "success";

  return (
    <ToastContext.Provider value={{ showSuccess, showError }}>
      {children}

      {toast && (
        <div className="pointer-events-none fixed top-5 right-4 z-[80] w-[min(100%-2rem,22rem)] sm:right-6">
          <div
            role={isSuccess ? "status" : "alert"}
            className={`pointer-events-auto overflow-hidden rounded-2xl border bg-white shadow-xl animate-in fade-in slide-in-from-top-3 duration-300 ${
              isSuccess
                ? "border-emerald-200"
                : "border-red-200"
            }`}
          >
            <div className="flex items-start gap-3 px-4 py-3.5">
              <span
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white ${
                  isSuccess ? "bg-emerald-600" : "bg-red-600"
                }`}
              >
                {isSuccess ? (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                    <path
                      d="M6.5 12.5 10 16l7.5-8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                    <path
                      d="M7 7l10 10M17 7 7 17"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </span>

              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-semibold tracking-wide ${
                    isSuccess ? "text-emerald-950" : "text-red-950"
                  }`}
                >
                  {isSuccess ? "Success" : "Error"}
                </p>

                <p
                  className={`mt-0.5 text-sm leading-relaxed ${
                    isSuccess ? "text-emerald-800" : "text-red-800"
                  }`}
                >
                  {toast.message}
                </p>
              </div>

              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => {
                  ++toastId.current;
                  setToast(null);
                }}
                className={`rounded-full p-1 transition ${
                  isSuccess
                    ? "text-emerald-700 hover:bg-emerald-50"
                    : "text-red-700 hover:bg-red-50"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <path
                    d="M7 7l10 10M17 7 7 17"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div
              className={`h-1 ${
                isSuccess ? "bg-emerald-100" : "bg-red-100"
              }`}
            >
              <div
                className={`h-full origin-left animate-[toast-life_4s_linear_forwards] ${
                  isSuccess ? "bg-emerald-600" : "bg-red-600"
                }`}
              />
            </div>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const value = useContext(ToastContext);

  if (!value) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return value;
}
