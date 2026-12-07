import toast from "react-hot-toast";

// UTILS
import { capitalize } from "./common.util";

// ERROR TOAST
export const errorToast = (message: string) => {
    toast.error(capitalize(message));
};

// SUCCESS TOAST
export const successToast = (message: string) => {
    toast.success(capitalize(message));
};

// WARNING TOAST
export const warningToast = (message: string) => {
    toast(capitalize(message), { icon: '⚠️', });
};

// INFO TOAST
export const infoToast = (message: string) => {
    toast(capitalize(message), { icon: 'ℹ️', });
};