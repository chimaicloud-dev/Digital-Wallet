import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { getUser, User } from "@/store/user";

export default function Transactions() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  if (!user) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-[100dvh] bg-[#f5f5f5] max-w-[430px] mx-auto flex flex-col"
    >
      <div className="bg-white px-4 py-4 sticky top-0 z-10 flex items-center shadow-sm">
        <Link href="/dashboard" className="text-primary font-medium text-base hover:opacity-80 active:opacity-60 py-2 pr-4">
          &lt; Back
        </Link>
        <h1 className="flex-1 text-center font-bold text-lg text-foreground pr-10">
          Transaction History
        </h1>
      </div>

      <div className="p-4 space-y-3 pt-6">
        {user.transactions.length === 0 ? (
          <div className="text-center text-muted-foreground mt-10 py-10 bg-white rounded-2xl border border-border/50">
            No transactions yet.
          </div>
        ) : (
          user.transactions.map((tx) => (
            <div key={tx.id} className="bg-white p-5 rounded-2xl shadow-sm border border-border/50 flex justify-between items-center relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
              <div>
                <div className="font-bold text-primary text-base mb-1">{tx.type}</div>
                <div className="text-xs text-muted-foreground">
                  {new Date(tx.date).toLocaleString(undefined, { 
                    year: 'numeric', month: 'short', day: 'numeric',
                    hour: '2-digit', minute:'2-digit'
                  })}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-foreground text-lg mb-0.5">
                  ₦{tx.amount.toLocaleString()}.00
                </div>
                <div className="text-xs font-medium text-emerald-600 bg-emerald-50 inline-block px-2 py-0.5 rounded-full">
                  {tx.status}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
