import { TodoDetailItem, TodoListItem } from "../types/todo";

export const initialDummyTodos: TodoListItem[] = [
  { id: 1, name: "비타민 챙겨 먹기", isCompleted: false },
  { id: 2, name: "맥주 마시기", isCompleted: true },
  { id: 3, name: "운동하기", isCompleted: false },
];

export const initialDummyDetailTodos: TodoDetailItem[] = [
  {
    id: 1,
    tenantId: "sammy-todo",
    name: "운동하기",
    isCompleted: false,
    memo: "러닝, 필라테스",
    imageUrl: "",
  },
  {
    id: 2,
    tenantId: "sammy-todo",
    name: "비타민 챙겨 먹기",
    isCompleted: true,
    memo: "오메가3, 프로폴리스, 아연 챙겨먹기",
    imageUrl: "",
  },
];
