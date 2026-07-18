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
  minerType: string;
  miningLimit: number;
  hasMined: boolean;
  planTokens: number;       // remaining mining capacity from purchased plan
  planEarnPerMine: number;  // amount earned per mine tap with a plan
};

const STORE_KEY = 'bank_wallet_user';

export function getUser(): User | null {
  const data = localStorage.getItem(STORE_KEY);
  if (!data) return null;
  try {
    const u = JSON.parse(data) as User;
    // backfill fields for accounts created before these were added
    if (u.planTokens === undefined) u.planTokens = 0;
    if (u.planEarnPerMine === undefined) u.planEarnPerMine = 0;
    return u;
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
