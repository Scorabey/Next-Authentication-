import { AxiosError } from "axios";
import { TOAST_TIMEOUT } from "../config";
import { toast } from "@/shared";

export const NetworkError = (error: AxiosError) => {
    if(!error.response) {
        toast.add({
            title: "Network error",
            description:
                "There is no connection to the server, check the connection and try again.",
            type: "error",
            timeout: TOAST_TIMEOUT,
        });
    }
}