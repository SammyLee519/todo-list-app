export interface TodoListItem {
  isCompleted: boolean;
  name: string;
  id: number;
}

export interface TodoDetailItem extends TodoListItem {
  imageUrl: string;
  memo: string | null;
  tenantId: string;
}
