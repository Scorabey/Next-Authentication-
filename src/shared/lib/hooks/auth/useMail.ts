import { MailApi, MailDto, NetworkError, toast } from "@/shared";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";

const mailApi = new MailApi();

export const useMail = () => {
  const verify = useMutation<unknown, AxiosError, MailDto>({
    mutationKey: ["mail", "verify", "me"],
    mutationFn: (dto: MailDto) => mailApi.verify(dto),
    onSuccess: () => {
      toast.add({
        description: "Mail verified was successfully",
        type: "success",
      });
    },
    onError: (error) => {
      NetworkError(error);
      switch (error.response?.status) {
        case 429:
          toast.add({
            description: "Too many request...",
            type: "error",
          });
        default:    // There is no error handling on the server, so only one exception is thrown.
          toast.add({
            description: "The link is outdated or broken, please resend the email.",
            type: "error",
          });
          break;
      }
    },
  });

  const verification = useMutation<unknown, AxiosError, void>({
    mutationKey: ["mail", "verification"],
    mutationFn: () => mailApi.verification(),
    retry: false,
    onSuccess: () => {
      toast.add({
        description: "Check your mail",
        type: "success",
      });
    },
    onError: (error) => {
      NetworkError(error);
      switch (error.response?.status) {
        case 429:
          toast.add({
            description: "Too many request...",
            type: "error",
          });
          break;
        case 409:
          toast.add({
            description: "Email adress was verified.",
            type: "error",
          });
          break;
        default:
          toast.add({
            description: "Something went wrong...",
            type: "error",
          });
          break;
      }
    },
  });

  return {
    verify,
    verification,
  };
};
