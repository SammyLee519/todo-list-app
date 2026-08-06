import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodoApi } from "../api/todoFetchers";

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodoApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
}
