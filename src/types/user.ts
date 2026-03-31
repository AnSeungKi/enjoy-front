export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  status: 'active' | 'inactive';
  bio?: string;
  tripCount: number;
  createdAt: string;
}
