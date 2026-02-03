/**
 * User Service - Sample service for Brain CI testing
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

export class UserService {
  private users: Map<string, User> = new Map();

  /**
   * Get user by ID - proper null handling
   */
  getUser(id: string): User | null {
    const user = this.users.get(id);
    if (!user) {
      return null;
    }
    return user;
  }

  /**
   * Create a new user with validation
   */
  createUser(name: string, email: string, role: User['role'] = 'user'): User {
    if (!name || name.trim().length === 0) {
      throw new Error('Name is required');
    }
    
    if (!email || !email.includes('@')) {
      throw new Error('Valid email is required');
    }

    const id = crypto.randomUUID();
    const user: User = { id, name: name.trim(), email: email.toLowerCase(), role };
    this.users.set(id, user);
    return user;
  }

  /**
   * Update user - safe update with null check
   */
  updateUser(id: string, updates: Partial<Omit<User, 'id'>>): User {
    const user = this.users.get(id);
    if (!user) {
      throw new Error(`User not found: ${id}`);
    }

    const updated: User = {
      ...user,
      ...updates,
    };
    this.users.set(id, updated);
    return updated;
  }

  /**
   * Delete user
   */
  deleteUser(id: string): boolean {
    return this.users.delete(id);
  }

  /**
   * List all users
   */
  listUsers(): User[] {
    return Array.from(this.users.values());
  }

  /**
   * Find users by role
   */
  findByRole(role: User['role']): User[] {
    return this.listUsers().filter(u => u.role === role);
  }
}
