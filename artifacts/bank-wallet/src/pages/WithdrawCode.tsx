import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { BankIcon } from "@/components/BankIcon";
import { Modal } from "@/components/Modal";
import { Spinner } from "@/components/Spinner";

export default function WithdrawCode() {
  const [, setLocation] = useLocation();
  const [code, setCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleKeyPress = (key: string) => {
    setErrorMsg("");
    if (key === "×") {
      setCode(prev => prev.slice(0, -1));
    } else if (key === "✓") {
      if (code.length === 0) return;
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setErrorMsg("Invalid code. Please try again.");
      }, 2000);
    } else {
      if (code.length < 6) {
        setCode(prev => prev + key);
      }
    }
  };

  const keys = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "×", "0", "✓"
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-[100dvh] bg-white max-w-[430px] mx-auto flex flex-col p-6"
    >
      <div className="flex flex-col items-center mt-6 mb-8">
        <BankIcon className="w-16 h-16 shadow-sm" size={32} />
      </div>

      <h1 className="text-2xl font-bold text-center mb-8 text-foreground tracking-tight">
        Enter Your WITHDRAW CODE
      </h1>

      <div className="mb-10 text-center relative h-[60px]">
        <div className="flex justify-center items-center h-full">
          {code.length > 0 ? (
            <div className="text-4xl tracking-[0.5em] font-mono text-primary font-bold">
              {code}
            </div>
          ) : (
            <div className="text-muted-foreground text-lg">
              ------
            </div>
          )}
        </div>
        {errorMsg && (
          <div className="absolute -bottom-6 w-full text-center text-destructive text-sm font-medium animate-in fade-in slide-in-from-top-2">
            {errorMsg}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-10 max-w-[300px] mx-auto w-full">
        {keys.map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className={`h-[72px] rounded-2xl text-2xl font-semibold shadow-sm active:scale-95 transition-transform flex items-center justify-center
              ${key === '✓' ? 'bg-primary text-primary-foreground' : 
                key === '×' ? 'bg-muted text-muted-foreground' : 
                'bg-slate-50 border border-border/50 text-foreground hover:bg-slate-100'}
            `}
          >
            {key}
          </button>
        ))}
      </div>

      <div className="mt-auto pb-4">
        <Link 
          href="/buy-code"
          className="w-full border-2 border-primary text-primary font-bold text-lg py-4 rounded-full flex items-center justify-center hover:bg-primary/5 active:scale-[0.98] transition-all"
        >
          Buy Code
        </Link>
      </div>

      {/* Processing Modal */}
      <Modal isOpen={isProcessing} dismissible={false}>
        <div className="flex flex-col items-center py-4">
          <Spinner size="lg" color="blue" className="mb-6" />
          <h3 className="text-xl font-bold text-foreground mb-2">Processing...</h3>
          <p className="text-muted-foreground text-center text-sm">
            Please wait while we process your withdrawal.
          </p>
        </div>
      </Modal>
    </motion.div>
  );
}
