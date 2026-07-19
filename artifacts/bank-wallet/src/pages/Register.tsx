import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { BankIcon } from "@/components/BankIcon";
import { saveUser } from "@/store/user";

export default function Register() {
  const [, setLocation] = useLocation();
  const [phone, setPhone] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10 || !accountName || accountNumber.length < 10) {
      return; // Basic validation
    }

    saveUser({
      phone,
      accountName,
      accountNumber,
      balance: 0,
      transactions: [],
      minerType: 'Free Miner',
      miningLimit: 63000,
      hasMined: false,
      planTokens: 0,
      planEarnPerMine: 0,
    });

    setLocation("/dashboard");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-[100dvh] bg-white p-6 max-w-[430px] mx-auto flex flex-col"
    >
      <div className="flex flex-col items-center mt-12 mb-10">
        <BankIcon className="w-16 h-16 shadow-sm" size={32} />
        <h1 className="text-2xl font-bold text-primary mt-4 tracking-tight">Bank Wallet</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 gap-5">
        <div className="space-y-1 relative">
          <label className="text-sm font-medium text-foreground ml-1">Phone number</label>
          <input 
            type="tel"
            required
            maxLength={11}
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            className="w-full border border-input rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white text-base"
          />
          <div className="text-[10px] text-muted-foreground text-right mt-1 font-mono absolute right-1 -bottom-4">
            {phone.length}/11
          </div>
        </div>

        <div className="space-y-1 pt-2 relative">
          <label className="text-sm font-medium text-foreground ml-1">Account Name</label>
          <input 
            type="text"
            required
            placeholder="Enter account name"
            value={accountName}
            onChange={(e) => setAccountName(e.target.value)}
            className="w-full border border-input rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white text-base"
          />
        </div>

        <div className="space-y-1 pt-2 relative">
          <label className="text-sm font-medium text-foreground ml-1">Account number</label>
          <input 
            type="tel"
            required
            maxLength={10}
            placeholder="Enter account number"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
            className="w-full border border-input rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white text-base"
          />
          <div className="text-[10px] text-muted-foreground text-right mt-1 font-mono absolute right-1 -bottom-4">
            {accountNumber.length}/10
          </div>
        </div>

        <div className="mt-auto pb-8 pt-10">
          <button 
            type="submit"
            disabled={phone.length < 10 || !accountName || accountNumber.length < 10}
            className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-full shadow-md hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none tracking-wide uppercase"
          >
            START EARNING
          </button>
        </div>
      </form>
    </motion.div>
  );
}
