import { message } from "antd";

// UTILS
import { capitalize } from "./common.util";

// ERROR TOAST
export const errorAntdToast = (msg: string) => {
    message.error(capitalize(msg));
};

// SUCCESS TOAST
export const successAntdToast = (msg: string) => {
    message.success(capitalize(msg));
};

// WARNING TOAST
export const warningAntdToast = (msg: string) => {
    message.warning(capitalize(msg));
};

// INFO TOAST
export const infoAntdToast = (msg: string) => {
    message.info(capitalize(msg));
};