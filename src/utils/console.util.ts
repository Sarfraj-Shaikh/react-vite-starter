// UTILS
import { capitalize } from "./common.util";

// CONSOLE LOG
export const logMessage = (message: string) => {
    console.log(capitalize(message));
};

// CONSOLE ERROR
export const logError = (message: string) => {
    console.error(capitalize(message));
};

// CONSOLE WARNING
export const logWarning = (message: string) => {
    console.warn(capitalize(message));
};

// CONSOLE TABLE
export const logTable = (message: string) => {
    console.table(capitalize(message));
};