import toast from "react-hot-toast";

export const successToast = (message) => {
  toast.success(message, {
    duration: 3000,
    position: "top-right",
  });
};

export const errorToast = (message) => {
  toast.error(message, {
    duration: 3000,
    position: "top-right",
  });
};

export const loadingToast = (message) => {
  toast.loading(message);
};