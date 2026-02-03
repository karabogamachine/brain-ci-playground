import { UserService, User } from '../src/user-service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService();
  });

  describe('createUser', () => {
    it('should create a user with valid data', () => {
      const user = service.createUser('John Doe', 'john@example.com');
      
      expect(user.id).toBeDefined();
      expect(user.name).toBe('John Doe');
      expect(user.email).toBe('john@example.com');
      expect(user.role).toBe('user');
    });

    it('should trim name and lowercase email', () => {
      const user = service.createUser('  Jane Doe  ', 'JANE@EXAMPLE.COM');
      
      expect(user.name).toBe('Jane Doe');
      expect(user.email).toBe('jane@example.com');
    });

    it('should throw on empty name', () => {
      expect(() => service.createUser('', 'test@example.com'))
        .toThrow('Name is required');
    });

    it('should throw on invalid email', () => {
      expect(() => service.createUser('Test', 'invalid-email'))
        .toThrow('Valid email is required');
    });
  });

  describe('getUser', () => {
    it('should return user when exists', () => {
      const created = service.createUser('Test', 'test@example.com');
      const found = service.getUser(created.id);
      
      expect(found).toEqual(created);
    });

    it('should return null for non-existent user', () => {
      const found = service.getUser('non-existent-id');
      
      expect(found).toBeNull();
    });
  });

  describe('updateUser', () => {
    it('should update user fields', () => {
      const user = service.createUser('Test', 'test@example.com');
      const updated = service.updateUser(user.id, { name: 'Updated', role: 'admin' });
      
      expect(updated.name).toBe('Updated');
      expect(updated.role).toBe('admin');
      expect(updated.email).toBe('test@example.com'); // unchanged
    });

    it('should throw for non-existent user', () => {
      expect(() => service.updateUser('fake-id', { name: 'Test' }))
        .toThrow('User not found');
    });
  });

  describe('deleteUser', () => {
    it('should delete existing user', () => {
      const user = service.createUser('Test', 'test@example.com');
      const result = service.deleteUser(user.id);
      
      expect(result).toBe(true);
      expect(service.getUser(user.id)).toBeNull();
    });

    it('should return false for non-existent user', () => {
      const result = service.deleteUser('fake-id');
      expect(result).toBe(false);
    });
  });

  describe('findByRole', () => {
    it('should filter users by role', () => {
      service.createUser('User1', 'u1@example.com', 'user');
      service.createUser('Admin1', 'a1@example.com', 'admin');
      service.createUser('User2', 'u2@example.com', 'user');
      
      const admins = service.findByRole('admin');
      const users = service.findByRole('user');
      
      expect(admins).toHaveLength(1);
      expect(users).toHaveLength(2);
    });
  });
});
