import { isAxiosError } from "axios";

// UTILS
import { errorToast } from "./toast.util";

// CHECK IS AXIOS ERROR
export const checkIsAxiosError = (err: unknown): boolean => {
    if (isAxiosError(err)) {
        if (err.response) {
            errorToast(err.response?.data?.message || err.response?.status);
        } else if (err.request) {
            errorToast("Network Error");
        } else {
            errorToast(err.message);
        }

        return true;
    }

    return false;
};