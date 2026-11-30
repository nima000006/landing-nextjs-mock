import { useState, useTransition } from "react";
import { notification } from "antd";
import { ActionResult } from "@/types/http";

interface UseServerActionOptions<T> {
  onSuccess?: (data: T) => void | Promise<void>;
  onError?: (error: { message: string; status?: number; code?: string }) => void;
  showSuccessToast?: boolean;
  showErrorToast?: boolean;
  successMessage?: string;
  errorTitle?: string;
}

export function useServerAction<TInput, TOutput>(
  action: (input: TInput) => Promise<ActionResult<TOutput>>,
  options: UseServerActionOptions<TOutput> = {}
) {
  const {
    onSuccess,
    onError,
    showSuccessToast = true,
    showErrorToast = true,
    successMessage = "Operation completed successfully",
    errorTitle = "Error",
  } = options;

  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string>("");

  const execute = async (input: TInput) => {
    setError("");

    return new Promise<ActionResult<TOutput>>((resolve) => {
      startTransition(async () => {
        try {
          const result = await action(input);

          if (result.isSuccess) {
            if (showSuccessToast) {
              notification.success({
                title: "Success",
                description: successMessage,
              });
            }

            await onSuccess?.(result.data);
            resolve(result);
          } else {
            const errorMessage = result.error.message;
            setError(errorMessage);

            if (showErrorToast) {
              notification.error({
                title: errorTitle,
                description: errorMessage,
              });
            }

            onError?.(result.error);
            resolve(result);
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "An unexpected error occurred";
          setError(errorMessage);
          if (showErrorToast) {
            notification.error({
              title: errorTitle,
              description: errorMessage,
            });
          }
          resolve({ isSuccess: false, error: { message: errorMessage } });
        }
      });
    });
  };

  const clearError = () => setError("");

  return {
    execute,
    isPending,
    error,
    clearError,
  };
}
