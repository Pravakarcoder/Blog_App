// Mock authentication service
export interface User {
  id: number;
  name: string;
  email: string;
  profilePicture?: string;
  bio?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock user database (in real app, this would be on server)
const mockUsers: User[] = [
  { id: 1, name: 'Demo User', email: 'demo@blog.com' },
  { id: 2, name: 'Alice Johnson', email: 'alice@example.com', bio: 'Tech enthusiast and blogger' },
  { id: 3, name: 'Bob Smith', email: 'bob@example.com', bio: 'Software developer passionate about web technologies' },
  { id: 4, name: 'Carol Williams', email: 'carol@example.com', bio: 'UX designer and creative writer' },
  { id: 5, name: 'David Brown', email: 'david@example.com', bio: 'Digital marketing expert' },
  { id: 6, name: 'Emma Davis', email: 'emma@example.com', bio: 'Full-stack developer and open source contributor' },
  { id: 7, name: 'Frank Miller', email: 'frank@example.com', bio: 'Tech blogger and podcast host' },
  { id: 8, name: 'Grace Lee', email: 'grace@example.com', bio: 'Product manager and agile enthusiast' },
  { id: 9, name: 'Henry Wilson', email: 'henry@example.com', bio: 'Data scientist and AI researcher' },
  { id: 10, name: 'Isabel Martinez', email: 'isabel@example.com', bio: 'Mobile app developer and tech speaker' },
];

export const authService = {
  login: async (credentials: LoginCredentials): Promise<{ user: User; token: string }> => {
    await delay(800);
    
    // Mock validation
    if (credentials.email === 'demo@blog.com' && credentials.password === 'password') {
      const user = mockUsers[0];
      const token = btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 86400000 }));
      return { user, token };
    }
    
    // Check if user exists in localStorage (for registered users)
    const storedUsers = localStorage.getItem('registeredUsers');
    if (storedUsers) {
      const users: User[] = JSON.parse(storedUsers);
      const foundUser = users.find(u => u.email === credentials.email);
      if (foundUser) {
        const token = btoa(JSON.stringify({ userId: foundUser.id, exp: Date.now() + 86400000 }));
        return { user: foundUser, token };
      }
    }
    
    throw new Error('Invalid email or password');
  },

  register: async (credentials: RegisterCredentials): Promise<{ user: User; token: string }> => {
    await delay(800);
    
    // Check if user already exists
    const storedUsers = localStorage.getItem('registeredUsers');
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    
    if (users.some(u => u.email === credentials.email)) {
      throw new Error('User with this email already exists');
    }
    
    // Create new user
    const newUser: User = {
      id: users.length + 2,
      name: credentials.name,
      email: credentials.email,
    };
    
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    const token = btoa(JSON.stringify({ userId: newUser.id, exp: Date.now() + 86400000 }));
    return { user: newUser, token };
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  validateToken: (token: string): boolean => {
    try {
      const decoded = JSON.parse(atob(token));
      return decoded.exp > Date.now();
    } catch {
      return false;
    }
  },

  updateProfile: async (userId: number, profileData: Partial<User>): Promise<User> => {
    await delay(500);
    
    const storedUsers = localStorage.getItem('registeredUsers');
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...profileData };
      localStorage.setItem('registeredUsers', JSON.stringify(users));
      
      // Update current user in localStorage
      const currentUser = localStorage.getItem('user');
      if (currentUser) {
        const user = JSON.parse(currentUser);
        if (user.id === userId) {
          const updatedUser = { ...user, ...profileData };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          return updatedUser;
        }
      }
      return users[userIndex];
    }
    
    // Handle demo user
    if (userId === 1) {
      const updatedDemoUser = { ...mockUsers[0], ...profileData };
      mockUsers[0] = updatedDemoUser;
      localStorage.setItem('user', JSON.stringify(updatedDemoUser));
      return updatedDemoUser;
    }
    
    throw new Error('User not found');
  },

  getUserById: async (userId: number): Promise<User | null> => {
    await delay(300);
    
    // Check mock users first (including JSONPlaceholder user IDs)
    const mockUser = mockUsers.find(u => u.id === userId);
    if (mockUser) {
      return mockUser;
    }
    
    // Check registered users in localStorage
    const storedUsers = localStorage.getItem('registeredUsers');
    if (storedUsers) {
      const users: User[] = JSON.parse(storedUsers);
      const found = users.find(u => u.id === userId);
      if (found) return found;
    }
    
    // Generate fallback user for any other ID
    return {
      id: userId,
      name: `User ${userId}`,
      email: `user${userId}@example.com`,
    };
  },
};
