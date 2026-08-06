import { useQuery } from "@tanstack/react-query";
import { fetchTodoDetailApi } from "../api/todoFetchers";

export function useTodoDetail(itemId: number) {
  return useQuery({
    queryKey: ["todo", itemId],
    queryFn: () => fetchTodoDetailApi(itemId),
    enabled: !!itemId,
  });
}
