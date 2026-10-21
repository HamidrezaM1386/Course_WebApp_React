import { toast } from "react-hot-toast";

export const toastSuccess = (message) => {
  toast.success(message, {
    icon: "✓",
    style: {
      backgroundColor: "var(--success-bg)",
      color: "var(--success)",
      border: "1px solid var(--success)",
    },
  });
};

export const toastError = (message) => {
  toast.error(message, {
    icon: "✕",
    style: {
      backgroundColor: "var(--error-bg)",
      color: "var(--error)",
      border: "1px solid var(--error)",
    },
  });
};

export const toastWarning = (message) => {
  toast(message, {
    icon: "!",
    style: {
      backgroundColor: "var(--warning-bg)",
      color: "var(--warning)",
      border: "1px solid var(--warning)",
    },
  });
};

export const toastInfo = (message) => {
  toast(message, {
    icon: "i",
    style: {
      backgroundColor: "var(--purple-primary-bg)",
      color: "var(--purple-primary)",
      border: "1px solid var(--purple-primary)",
    },
  });
};
