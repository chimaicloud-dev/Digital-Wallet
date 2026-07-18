import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { BankIcon } from "@/components/BankIcon";
import { Modal } from "@/components/Modal";
import { Spinner } from "@/components/Spinner";
import { getUser, saveUser, getPendingWithdrawal, clearPendingWithdrawal } from "@/store/user";

const VALID_CODES = ["729143", "485362", "617489", "930271", "581634"];

export default function WithdrawCode() {
  const [, setLocation] = useLocation();
  const [code, setCode]           = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg]   = useState("");
  const [showSuccess, setShowSuccess]   = useState(false);

  const handleKeyPress = (key: string) => {
    setErrorMsg("");
    if (key === "×") {
      setCode(prev => prev.slice(0, -1));
    } else if (key === "✓") {
      if (code.length === 0) return;
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        if (VALID_CODES.includes(code)) {
          const user = getUser();
          const pending = getPendingWithdrawal();
          if (user) {
            const withdrawnAmount = user.balance;
            user.balance = 0;
            user.transactions.unshift({
              id: Math.random().toString(36).substring(2, 9),
              type: 'Withdrawal',
              amount: withdrawnAmount,
              date: new Date().toISOString(),
              status: 'Successful',
              toAccountName:   pending?.toAccountName   ?? '—',
              toAccountNumber: pending?.toAccountNumber ?? '—',
              toBank:          pending?.toBank          ?? '—',
            });
            saveUser(user);
            clearPendingWithdrawal();
          }
          setShowSuccess(true);
        } else {
          setErrorMsg("Invalid code. Please try again or buy a valid code.");
        }
      }, 2000);
    } else {
      if (code.length < 6) setCode(prev => prev + key);
    }
  };

  const keys = ["1","2","3","4","5","6","7","8","9","×","0","✓"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-[100dvh] bg-white max-w-[430px] mx-auto flex flex-col p-6"
    >
      <div className="flex flex-col items-center mt-6 mb-6">
        <BankIcon className="w-16 h-16 shadow-sm" size={32} />
      </div>

      <h1 className="text-2xl font-bold text-center mb-8 text-foreground tracking-tight">
        Enter Your WITHDRAW CODE
      </h1>

      <div className="mb-8 text-center relative">
        <div className="border border-border rounded-xl py-4 px-6 min-h-[58px] flex items-center justify-center">
          {code.length > 0 ? (
            <div className="text-3xl tracking-[0.6em] font-mono text-primary font-bold">{code}</div>
          ) : (
            <div className="text-muted-foreground/40 text-2xl tracking-[0.6em] font-mono">------</div>
          )}
        </div>
        {errorMsg && (
          <motion.p initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }} className="mt-2 text-red-500 text-sm font-medium">
            {errorMsg}
          </motion.p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8 max-w-[320px] mx-auto w-full">
        {keys.map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="h-[68px] rounded-2xl text-2xl font-bold shadow-sm active:scale-95 transition-transform flex items-center justify-center bg-primary text-primary-foreground hover:brightness-110"
          >
            {key}
          </button>
        ))}
      </div>

      <div className="mt-auto pb-2 flex justify-center">
        <button
          onClick={() => setLocation("/buy-code")}
          className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-full text-base hover:brightness-110 active:scale-[0.98] transition-all shadow-md"
        >
          Buy Code
        </button>
      </div>

      <Modal isOpen={isProcessing} dismissible={false}>
        <div className="flex flex-col items-center py-4 text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">Processing...</h3>
          <p className="text-muted-foreground text-sm mb-5">Please wait while we process your withdrawal.</p>
          <Spinner size="lg" color="blue" />
        </div>
      </Modal>

      <Modal isOpen={showSuccess} dismissible={false}>
        <div className="flex flex-col items-center text-center py-2">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Withdrawal Successful!</h3>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            Your withdrawal has been processed successfully. Funds will be credited to your account shortly.
          </p>
          <button
            onClick={() => setLocation("/dashboard")}
            className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-full hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </Modal>
    </motion.div>
  );
}
