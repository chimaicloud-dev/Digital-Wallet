export type Transaction = {
  id: string;
  type: 'Mining' | 'Withdrawal';
  amount: number;
  date: string;
  status: 'Successful' | 'Failed';
  // Withdrawal-specific fields
  toAccountName?: string;
  toAccountNumber?: string;
  toBank?: string;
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
  planTokens: number;
  planEarnPerMine: number;
};

const STORE_KEY = 'bank_wallet_user';

export function getUser(): User | null {
  const data = localStorage.getItem(STORE_KEY);
  if (!data) return null;
  try {
    const u = JSON.parse(data) as User;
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

// Temporary withdrawal details stored in sessionStorage
const PENDING_WD_KEY = 'pending_withdrawal';

export function savePendingWithdrawal(details: {
  toAccountName: string;
  toAccountNumber: string;
  toBank: string;
  amount: number;
}) {
  sessionStorage.setItem(PENDING_WD_KEY, JSON.stringify(details));
}

export function getPendingWithdrawal() {
  const data = sessionStorage.getItem(PENDING_WD_KEY);
  if (!data) return null;
  try { return JSON.parse(data); } catch { return null; }
}

export function clearPendingWithdrawal() {
  sessionStorage.removeItem(PENDING_WD_KEY);
}
