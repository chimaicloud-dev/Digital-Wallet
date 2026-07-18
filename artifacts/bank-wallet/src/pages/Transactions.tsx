import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Pickaxe, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { getUser, User, Transaction } from "@/store/user";

function TxCard({ tx, index }: { tx: Transaction; index: number }) {
  const isWithdrawal = tx.type === "Withdrawal";
  const date = new Date(tx.date);

  const dateStr = date.toLocaleDateString("en-NG", {
    day: "2-digit", month: "short", year: "numeric",
  });
  const timeStr = date.toLocaleTimeString("en-NG", {
    hour: "2-digit", minute: "2-digit", hour12: true,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl shadow-sm border border-border/40 overflow-hidden"
    >
      {/* Top row */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        {/* Icon */}
        <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${isWithdrawal ? "bg-red-100" : "bg-primary/15"}`}>
          {isWithdrawal
            ? <ArrowUpRight size={22} className="text-red-500" />
            : <Pickaxe size={22} className="text-primary" />
          }
        </div>

        {/* Middle */}
        <div className="flex-1 min-w-0">
          <p className="font-bold text-foreground text-sm">{isWithdrawal ? "Withdrawal" : "Mining Reward"}</p>
          {isWithdrawal && tx.toAccountName ? (
            <p className="text-xs text-muted-foreground truncate">To: {tx.toAccountName}</p>
          ) : (
            <p className="text-xs text-muted-foreground">Mining earnings credited</p>
          )}
        </div>

        {/* Amount */}
        <div className="text-right shrink-0">
          <p className={`font-extrabold text-base ${isWithdrawal ? "text-red-500" : "text-emerald-600"}`}>
            {isWithdrawal ? "-" : "+"}₦{tx.amount.toLocaleString()}
          </p>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            tx.status === "Successful"
              ? "bg-emerald-50 text-emerald-600"
              : "bg-red-50 text-red-500"
          }`}>
            {tx.status}
          </span>
        </div>
      </div>

      {/* Withdrawal details row */}
      {isWithdrawal && (tx.toAccountNumber || tx.toBank) && (
        <div className="mx-4 mb-3 bg-slate-50 rounded-xl px-3 py-2.5 space-y-1">
          {tx.toAccountNumber && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Account No.</span>
              <span className="font-semibold text-foreground tracking-wider">{tx.toAccountNumber}</span>
            </div>
          )}
          {tx.toBank && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Bank</span>
              <span className="font-semibold text-foreground">{tx.toBank}</span>
            </div>
          )}
          {tx.toAccountName && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Recipient</span>
              <span className="font-semibold text-foreground">{tx.toAccountName}</span>
            </div>
          )}
        </div>
      )}

      {/* Footer: date/time + reference */}
      <div className="flex justify-between items-center px-4 pb-3 border-t border-border/30 pt-2">
        <span className="text-[11px] text-muted-foreground">{dateStr} · {timeStr}</span>
        <span className="text-[10px] text-muted-foreground/60 font-mono">Ref: {tx.id.toUpperCase()}</span>
      </div>
    </motion.div>
  );
}

export default function Transactions() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => { setUser(getUser()); }, []);

  if (!user) return null;

  const txs = [...user.transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalMined    = txs.filter(t => t.type === "Mining").reduce((s, t) => s + t.amount, 0);
  const totalWithdrawn = txs.filter(t => t.type === "Withdrawal").reduce((s, t) => s + t.amount, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-[100dvh] bg-[#f9f5e8] max-w-[430px] mx-auto flex flex-col"
    >
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 flex items-center shadow-sm">
        <Link href="/dashboard" className="text-primary font-semibold text-sm hover:opacity-80 py-1 pr-4">
          &lt; Back
        </Link>
        <h1 className="flex-1 text-center font-bold text-lg text-foreground pr-10">
          Transaction History
        </h1>
      </div>

      {/* Summary cards */}
      {txs.length > 0 && (
        <div className="px-4 pt-5 pb-2 grid grid-cols-2 gap-3">
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <ArrowDownLeft size={14} className="text-emerald-600" />
              <span className="text-xs text-emerald-700 font-semibold">Total Mined</span>
            </div>
            <p className="text-lg font-extrabold text-emerald-700">₦{totalMined.toLocaleString()}</p>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <ArrowUpRight size={14} className="text-red-500" />
              <span className="text-xs text-red-600 font-semibold">Total Withdrawn</span>
            </div>
            <p className="text-lg font-extrabold text-red-500">₦{totalWithdrawn.toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Transaction list */}
      <div className="px-4 pb-10 pt-3 space-y-3 flex-1">
        {txs.length === 0 ? (
          <div className="text-center text-muted-foreground mt-14 py-12 bg-white rounded-2xl border border-border/50">
            <Pickaxe size={36} className="mx-auto mb-3 text-muted-foreground/40" />
            <p className="font-medium">No transactions yet.</p>
            <p className="text-sm mt-1">Start mining to see your history here.</p>
          </div>
        ) : (
          txs.map((tx, i) => <TxCard key={tx.id} tx={tx} index={i} />)
        )}
      </div>
    </motion.div>
  );
}
