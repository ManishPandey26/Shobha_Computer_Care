import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";

const ToastContext = createContext(null);

let id = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ type = "info", text, duration = 3000 }) => {
    const tid = ++id;
    setToasts((t) => [...t, { id: tid, type, text }]);
    if (duration > 0) {
      setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== tid));
      }, duration);
    }
    return tid;
  }, []);

  const removeToast = useCallback((tid) => {
    setToasts((t) => t.filter((x) => x.id !== tid));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`max-w-sm w-full px-4 py-3 rounded-lg shadow-lg border ${
              t.type === "success"
                ? "bg-white border-green-200"
                : t.type === "error"
                  ? "bg-white border-red-200"
                  : "bg-white border-gray-200"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${t.type === "success" ? "text-green-700" : t.type === "error" ? "text-red-700" : "text-gray-800"}`}
                >
                  {t.text}
                </p>
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="text-gray-400 hover:text-gray-600 ml-2"
                aria-label="dismiss"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export default ToastContext;
