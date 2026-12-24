import { toast } from "react-toastify";

const textOf = (message) => {
  if (message == null) return "";
  if (typeof message === "string") return message;
  if (message instanceof Error) return message.message;
  try {
    return String(message);
  } catch {
    return "Something went wrong";
  }
};

export const notifyFromAlert = (message) => {
  const text = textOf(message).trim() || "Done";
  const lower = text.toLowerCase();

  if (
    /(fail|failed|error|invalid|unable|not found|unauthorized|denied|wrong|cannot|can't)/.test(
      lower,
    )
  ) {
    toast.error(text);
    return;
  }

  if (/(please|required|must|select|upload|fill|enter)/.test(lower)) {
    toast.warning(text);
    return;
  }

  if (
    /(success|successfully|updated|deleted|saved|sent|submitted)/.test(lower)
  ) {
    toast.success(text);
    return;
  }

  toast.info(text);
};

export const installAlertToast = () => {
  if (typeof window === "undefined" || window.__twistBasketAlertToastInstalled) return;
  window.__twistBasketAlertToastInstalled = true;
  window.alert = (message) => {
    notifyFromAlert(message);
  };
};
