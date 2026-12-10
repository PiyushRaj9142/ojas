import { UserProfile } from '../types/user';

export const REGISTERED_USERS: UserProfile[] = [
  {
    id: 'usr-1',
    name: 'Ramesh Patel (रमेश पटेल)',
    mobile: '9876543210',
    farmName: 'Patel Agro Farms (ग्रीन वैली फार्म्स)',
    coldStorageId: 'SC-001',
    location: 'Nashik, Maharashtra',
    totalCapacityKg: 500,
    language: 'en',
    tempUnit: '°C',
    weightUnit: 'kg',
    notificationsEnabled: true,
    darkMode: false,
    themeMode: 'LIGHT',
    demoMode: false,
    isLoggedIn: true,
  },
  {
    id: 'usr-2',
    name: 'Suresh Kumar (सुरेश कुमार)',
    mobile: '9812345678',
    farmName: 'Kisan Golden Harvest (किसान फार्म)',
    coldStorageId: 'SC-002',
    location: 'Pune, Maharashtra',
    totalCapacityKg: 750,
    language: 'hi',
    tempUnit: '°C',
    weightUnit: 'kg',
    notificationsEnabled: true,
    darkMode: false,
    themeMode: 'MILD',
    demoMode: false,
    isLoggedIn: true,
  },
  {
    id: 'usr-3',
    name: 'Anita Devi (अनिता देवी)',
    mobile: '9823456789',
    farmName: 'Devi Organic Produce (जैविक फार्म)',
    coldStorageId: 'SC-003',
    location: 'Baramati, Maharashtra',
    totalCapacityKg: 600,
    language: 'hinglish',
    tempUnit: '°C',
    weightUnit: 'kg',
    notificationsEnabled: true,
    darkMode: false,
    themeMode: 'DARK',
    demoMode: false,
    isLoggedIn: true,
  },
  {
    id: 'usr-4',
    name: 'Rajesh Patil (राजेश पाटिल)',
    mobile: '9988776655',
    farmName: 'Patil Cold Chain Units (पाटिल फार्म)',
    coldStorageId: 'SC-004',
    location: 'Nagpur, Maharashtra',
    totalCapacityKg: 1000,
    language: 'en',
    tempUnit: '°C',
    weightUnit: 'kg',
    notificationsEnabled: true,
    darkMode: false,
    themeMode: 'LIGHT',
    demoMode: false,
    isLoggedIn: true,
  },
];

export function findUserByPhone(phone: string): UserProfile | undefined {
  const clean = phone.replace(/\D/g, '').slice(-10);
  return REGISTERED_USERS.find((u) => u.mobile.replace(/\D/g, '').slice(-10) === clean);
}

export function findUserByIdentifier(identifier: string): UserProfile | undefined {
  const trimmed = identifier.trim();
  const cleanPhone = trimmed.replace(/\D/g, '').slice(-10);
  
  return REGISTERED_USERS.find(
    (u) =>
      (cleanPhone.length >= 10 && u.mobile.replace(/\D/g, '').slice(-10) === cleanPhone) ||
      u.coldStorageId.toLowerCase() === trimmed.toLowerCase() ||
      u.id.toLowerCase() === trimmed.toLowerCase()
  );
}

// In-memory credential store for demo/registered accounts (never logged or persisted in plain text)
const USER_CREDENTIALS = new Map<string, string>([
  ['usr-1', '1234'],
  ['usr-2', '1234'],
  ['usr-3', '1234'],
  ['usr-4', '1234'],
]);

export function verifyUserCredentials(identifier: string, password: string): UserProfile | null {
  const user = findUserByIdentifier(identifier);
  if (!user) return null;
  const expected = USER_CREDENTIALS.get(user.id);
  if (!expected || expected !== password) return null;
  return user;
}

export function updateUserPassword(mobile: string, newPassword: string): boolean {
  const user = findUserByPhone(mobile);
  if (!user) return false;
  USER_CREDENTIALS.set(user.id, newPassword);
  return true;
}

export function isDemoEnvironment(): boolean {
  if (typeof __DEV__ !== 'undefined' && __DEV__) return true;
  if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') return true;
  return false;
}

export function registerNewUser(data: {
  name: string;
  mobile: string;
  location: string;
  email?: string;
  state?: string;
  district?: string;
  village?: string;
  password?: string;
  coldStorageId?: string;
  language?: any;
}): UserProfile {
  const cleanMobile = data.mobile.replace(/\D/g, '').slice(-10) || '9876543210';
  const existing = findUserByPhone(cleanMobile);
  if (existing) {
    return existing;
  }

  const generatedId = data.coldStorageId || `SC-${Math.floor(100 + Math.random() * 900)}`;
  const newUser: UserProfile = {
    id: `usr-${Date.now()}`,
    name: data.name || 'Kisan Farmer',
    mobile: cleanMobile,
    farmName: `${data.name || 'Kisan'} Agro Farm (सोलर फार्म)`,
    coldStorageId: generatedId,
    location: data.location || [data.village, data.district, data.state].filter(Boolean).join(', ') || 'Guwahati, Assam',
    email: data.email,
    state: data.state,
    district: data.district,
    village: data.village,
    totalCapacityKg: 500,
    language: data.language || 'en',
    tempUnit: '°C',
    weightUnit: 'kg',
    notificationsEnabled: true,
    darkMode: false,
    themeMode: 'LIGHT',
    demoMode: false,
    isLoggedIn: true,
  };

  if (data.password) {
    USER_CREDENTIALS.set(newUser.id, data.password);
  } else {
    USER_CREDENTIALS.set(newUser.id, '1234');
  }

  // Add to in-memory list
  REGISTERED_USERS.unshift(newUser);
  return newUser;
}
