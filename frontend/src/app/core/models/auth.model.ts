export type UserRole = 'ADMIN' | 'STAFF' | 'AUDITOR';

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  role: UserRole;
}
