import { promises as fs } from 'fs';
import path from 'path';
import { Role } from '@/types/permission';

export interface UserData {
  id: string;
  username: string;
  password: string;
  role: Role;
  email: string;
  status: 'active' | 'inactive';
}

const DATA_FILE = path.join(process.cwd(), 'data', 'users.json');

const DEFAULT_USERS: UserData[] = [
  { id: '1', username: 'admin', password: '123456', role: 'super_admin', email: 'admin@example.com', status: 'active' },
  { id: '2', username: 'manager', password: '123456', role: 'admin', email: 'manager@example.com', status: 'active' },
  { id: '3', username: 'user', password: '123456', role: 'user', email: 'user@example.com', status: 'active' },
  { id: '4', username: 'guest', password: '123456', role: 'guest', email: 'guest@example.com', status: 'active' },
];

const ensureDataDir = async () => {
  const dataDir = path.dirname(DATA_FILE);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
};

export const getUsers = async (): Promise<UserData[]> => {
  try {
    await ensureDataDir();
    
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      const users = JSON.parse(data) as UserData[];
      console.log('[Users] Loaded users from file:', users.length);
      console.log('[Users] User list:', users.map((u: UserData) => u.username));
      return users.length > 0 ? users : DEFAULT_USERS;
    } catch (readError) {
      console.log('[Users] File not found or invalid, using defaults');
      await saveUsers(DEFAULT_USERS);
      return DEFAULT_USERS;
    }
  } catch (error) {
    console.error('[Users] Error loading users:', error);
    return DEFAULT_USERS;
  }
};

export const saveUsers = async (users: UserData[]): Promise<void> => {
  try {
    await ensureDataDir();
    await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), 'utf-8');
    console.log('[Users] Saved', users.length, 'users to file');
    console.log('[Users] Saved usernames:', users.map(u => u.username));
  } catch (error) {
    console.error('[Users] Failed to save users:', error);
    throw new Error('Failed to save user data');
  }
};

export const findUser = async (username: string, password: string): Promise<UserData | undefined> => {
  const users = await getUsers();
  console.log('[Login] Trying to find user:', username);
  console.log('[Login] Available users:', users.map(u => u.username));
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    console.log('[Login] User found:', user.username, 'with role:', user.role);
  } else {
    console.log('[Login] User not found or password mismatch');
  }
  
  return user;
};

export const findUserByUsername = async (username: string): Promise<UserData | undefined> => {
  const users = await getUsers();
  return users.find(u => u.username === username);
};

export const addUser = async (user: UserData): Promise<UserData> => {
  const users = await getUsers();
  users.push(user);
  await saveUsers(users);
  return user;
};

export const updateUser = async (id: string, updates: Partial<UserData>): Promise<UserData | null> => {
  const users = await getUsers();
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    // 如果新密码为空，不更新密码字段，保留原有密码
    if (!updates.password) {
      delete updates.password;
    }
    users[index] = { ...users[index], ...updates };
    await saveUsers(users);
    return users[index];
  }
  return null;
};

export const deleteUser = async (id: string): Promise<boolean> => {
  const users = await getUsers();
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    users.splice(index, 1);
    await saveUsers(users);
    return true;
  }
  return false;
};

export const findUserById = async (id: string): Promise<UserData | undefined> => {
  const users = await getUsers();
  return users.find(u => u.id === id);
};
