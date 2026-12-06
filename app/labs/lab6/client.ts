import axios from "axios";

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const LAB6_API = `${HTTP_SERVER}/lab6`;
const TODOS_API = `${LAB6_API}/todos`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type ConnectionStatus = {
  mongo: boolean;
  connected: boolean;
  state: string;
  database: string | null;
  connectionStringConfigured: boolean;
  note: string;
};

export type Todo = {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
};

export type Lab6User = {
  _id: string;
  firstName?: string;
  lastName?: string;
  username: string;
  email?: string;
  role?: string;
};

export const fetchStatus = async (): Promise<ConnectionStatus> => {
  const { data } = await axios.get(`${LAB6_API}/status`);
  return data;
};

export const findAllTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(TODOS_API);
  return data;
};

export const findCompletedTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(`${TODOS_API}?completed=true`);
  return data;
};

export const createTodo = async (todo: Partial<Todo>): Promise<Todo> => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};

export const updateTodo = async (todo: Todo): Promise<Todo> => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data;
};

export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};

export const findAllUsers = async (): Promise<Lab6User[]> => {
  const { data } = await axios.get(USERS_API);
  return data;
};

export const findUsersByRole = async (role: string): Promise<Lab6User[]> => {
  const { data } = await axios.get(`${USERS_API}?role=${role}`);
  return data;
};

export const findUsersByPartialName = async (
  name: string,
): Promise<Lab6User[]> => {
  const { data } = await axios.get(
    `${USERS_API}?name=${encodeURIComponent(name)}`,
  );
  return data;
};

export const createUser = async (user: Partial<Lab6User> & { password: string }) => {
  const { data } = await axios.post(USERS_API, user);
  return data as Lab6User;
};

export const updateUser = async (user: Lab6User) => {
  const { data } = await axios.put(`${USERS_API}/${user._id}`, user);
  return data as Lab6User;
};

export const deleteUser = async (userId: string) => {
  const { data } = await axios.delete(`${USERS_API}/${userId}`);
  return data;
};
