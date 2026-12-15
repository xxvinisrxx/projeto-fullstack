export type Permission = 'admin:access' | 'products:manage';

export interface User {
  name: string;
  email: string;
  permissions: Permission[];
}
