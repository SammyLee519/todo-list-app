import { API_BASE_URL, API_PATH } from "@/constants/apiPath";

import type { TodoListItem, TodoDetailItem } from "@/features/todo/types/todo";
import { fetcher } from "@/utils/fetcher";

/**
 * 할 일 목록 조회 api
 */
export const fetchTodoListApi = async (): Promise<TodoListItem[]> => {
  return fetcher<TodoListItem[]>(API_PATH.ITEMS_QUERY());
};

export type CreateTodoRequest = {
  name: string;
};

/**
 * 할 일 항목 등록 api
 */
export const createTodoApi = async (
  data: CreateTodoRequest,
): Promise<TodoDetailItem> => {
  return fetcher<TodoDetailItem>(API_PATH.ITEMS, {
    method: "POST",
    body: JSON.stringify(data),
  });
};

/**
 * 할 일 항목 상세 조회 api
 */
export const fetchTodoDetailApi = async (
  itemId: number,
): Promise<TodoDetailItem> => {
  return fetcher<TodoDetailItem>(API_PATH.ITEM_DETAIL(itemId));
};

export type UpdateTodoRequest = Partial<Omit<TodoDetailItem, "id">>;

/**
 * 할 일 항목 수정 api
 */
export const updateTodoApi = async (
  itemId: number,
  data: UpdateTodoRequest,
): Promise<TodoDetailItem> => {
  return fetcher<TodoDetailItem>(API_PATH.ITEM_DETAIL(itemId), {
    method: "PATCH",
    body: JSON.stringify(data),
  });
};

/**
 * 할 일 삭제 api
 */
export const deleteTodoApi = async (itemId: number): Promise<void> => {
  return fetcher<void>(API_PATH.ITEM_DETAIL(itemId), {
    method: "DELETE",
  });
};

export type UploadImageResponse = {
  url: string;
};

/**
 * 이미지 업로드 api
 */
export const uploadImageApi = async (
  file: File,
): Promise<UploadImageResponse> => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_BASE_URL}${API_PATH.IMAGE_UPLOAD}`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("이미지 업로드에 실패했습니다.");
  return res.json();
};
