import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { BankIcon } from "@/components/BankIcon";
import { Modal } from "@/components/Modal";
import { Spinner } from "@/components/Spinner";
import { getUser, savePendingWithdrawal } from "@/store/user";

const BANKS = [
  "Access Bank", "Citibank", "Ecobank", "Fidelity Bank", "First Bank",
  "First City Monument Bank (FCMB)", "Globus Bank", "Guaranty Trust Bank (GTBank)",
  "Heritage Bank", "Keystone Bank", "Kuda Bank", "Moniepoint MFB",
  "OPay", "PalmPay", "Polaris Bank", "Providus Bank", "Stanbic IBTC Bank",
  "Standard Chartered", "Sterling Bank", "SunTrust Bank", "Titan Trust Bank",
  "Union Bank", "United Bank for Africa (UBA)", "Unity Bank",
  "VFD Microfinance Bank", "Wema Bank", "Zenith Bank",
];

export default function Withdraw() {
  const [, setLocation] = useLocation();
  const user = getUser();

  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName]     = useState("");
  const [bank, setBank]                   = useState("");
  const [showConfirm, setShowConfirm]     = useState(false);
  const [isProcessing, setIsProcessing]   = useState(false);

  const amount    = user?.balance ?? 0;
  const canSubmit = accountNumber.length === 10 && accountName.trim() && bank;

  const handleWithdraw = () => { if (canSubmit) setShowConfirm(true); };

  const handleConfirm = () => {
    setShowConfirm(false);
    setIsProcessing(true);
    // Save details so WithdrawCode can record them on success
    savePendingWithdrawal({ toAccountName: accountName, toAccountNumber: accountNumber, toBank: bank, amount });
    setTimeout(() => {
      setIsProcessing(false);
      setLocation("/withdraw-code");
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-h-[100dvh] bg-white max-w-[430px] mx-auto flex flex-col px-5 pt-8 pb-10"
    >
      <div className="flex flex-col items-center mb-6">
        <h1 className="text-xl font-bold text-foreground mb-5 text-center">
          Input your withdraw details
        </h1>
        <BankIcon className="w-14 h-14 shadow-sm" size={28} />
      </div>

      <div className="flex flex-col gap-4 flex-1">
        {/* Account Number */}
        <div className="relative">
          <input
            type="tel"
            maxLength={10}
            placeholder="Account Number"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
            className="w-full border border-primary rounded-xl px-4 py-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
          <span className="absolute right-3 bottom-3 text-xs text-muted-foreground font-mono">
            {accountNumber.length}/10
          </span>
        </div>

        {/* Account Name */}
        <input
          type="text"
          placeholder="Account Name"
          value={accountName}
          onChange={(e) => setAccountName(e.target.value)}
          className="w-full border border-primary rounded-xl px-4 py-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
        />

        {/* Bank */}
        <select
          value={bank}
          onChange={(e) => setBank(e.target.value)}
          className="w-full border border-primary rounded-xl px-4 py-4 text-base bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all appearance-none"
        >
          <option value="">Select Bank</option>
          {BANKS.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>

        {/* Fixed Amount */}
        <div>
          <div className="w-full bg-[#1a2332] text-white rounded-xl px-4 py-4 text-lg font-bold tracking-wide">
            {amount.toLocaleString()}
          </div>
          <p className="text-sm text-muted-foreground mt-1.5 ml-1">Fixed withdrawal amount</p>
        </div>

        <div className="mt-4">
          <button
            onClick={handleWithdraw}
            disabled={!canSubmit}
            className="w-full bg-primary text-primary-foreground font-extrabold text-lg py-4 rounded-xl tracking-widest shadow-md hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-40 disabled:pointer-events-none uppercase"
          >
            Withdraw
          </button>
        </div>
      </div>

      {/* Confirm Modal */}
      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)}>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full border-2 border-slate-300 flex items-center justify-center mb-5">
            <span className="text-3xl text-slate-400 font-bold">?</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">Confirm Withdrawal</h3>
          <p className="text-muted-foreground text-base mb-2 leading-relaxed">
            Are you sure you want to withdraw ₦{amount.toLocaleString()}?
          </p>
          {bank && (
            <div className="w-full bg-slate-50 rounded-xl p-3 mb-5 text-left space-y-1">
              <p className="text-sm text-muted-foreground">To: <span className="font-semibold text-foreground">{accountName}</span></p>
              <p className="text-sm text-muted-foreground">Account: <span className="font-semibold text-foreground">{accountNumber}</span></p>
              <p className="text-sm text-muted-foreground">Bank: <span className="font-semibold text-foreground">{bank}</span></p>
            </div>
          )}
          <div className="flex gap-3 w-full">
            <button onClick={handleConfirm} className="flex-1 bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all">
              Yes, Withdraw
            </button>
            <button onClick={() => setShowConfirm(false)} className="flex-1 bg-red-500 text-white font-bold py-3.5 rounded-xl hover:bg-red-600 active:scale-[0.98] transition-all">
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* Processing Modal */}
      <Modal isOpen={isProcessing} dismissible={false}>
        <div className="flex flex-col items-center py-6 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-3">Processing...</h3>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            Please wait while we process your withdrawal.
          </p>
          <Spinner size="lg" color="blue" />
        </div>
      </Modal>
    </motion.div>
  );
}
