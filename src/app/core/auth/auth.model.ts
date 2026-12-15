export type Permission =
  | 'admin:access'
  | 'orders:manage'
  | 'products:manage'
  | 'messages:manage'
  | 'content:manage'
  | 'partners:manage';

export interface User {
  name: string;
  email: string;
  permissions: Permission[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface Session {
  token: string;
  user: User;
}
