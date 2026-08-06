import { useQuery } from "@tanstack/react-query";
import { fetchTodoListApi } from "../api/todoFetchers";

export function useTodoList() {
  return useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodoListApi,
  });
}
