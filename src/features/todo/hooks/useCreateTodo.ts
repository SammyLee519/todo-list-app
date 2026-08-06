import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTodoApi } from "../api/todoFetchers";

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodoApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
}
