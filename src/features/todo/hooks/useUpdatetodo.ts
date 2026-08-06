import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateTodoApi,
  uploadImageApi,
  type UpdateTodoRequest,
} from "../api/todoFetchers";

interface UpdateTodoVariables {
  itemId: number;
  data: UpdateTodoRequest;
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ itemId, data }: UpdateTodoVariables) =>
      updateTodoApi(itemId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
}

export function useUploadImage() {
  return useMutation({
    mutationFn: (file: File) => uploadImageApi(file),
  });
}
