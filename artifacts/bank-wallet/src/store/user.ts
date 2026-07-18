export type Transaction = {
  id: string;
  type: 'Mining';
  amount: number;
  date: string;
  status: 'Successful';
};

export type User = {
  phone: string;
  accountName: string;
  accountNumber: string;
  balance: number;
  transactions: Transaction[];
  minerType: 'Free Miner' | 'Silver Miner' | 'Gold Miner';
  miningLimit: number;
  hasMined: boolean;
};

const STORE_KEY = 'bank_wallet_user';

export function getUser(): User | null {
  const data = localStorage.getItem(STORE_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data) as User;
  } catch {
    return null;
  }
}

export function saveUser(user: User) {
  localStorage.setItem(STORE_KEY, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(STORE_KEY);
}
