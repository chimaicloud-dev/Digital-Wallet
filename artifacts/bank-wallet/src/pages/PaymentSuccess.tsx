import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();

  const params = new URLSearchParams(window.location.search);
  const planName = params.get("plan") || "Plan";
  const amount = params.get("amount") || "";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-[100dvh] bg-[#f5f5f5] max-w-[430px] mx-auto flex flex-col items-center justify-center px-6"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 }}
        className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6"
      >
        <CheckCircle2 size={56} className="text-primary" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-center mb-8"
      >
        <h1 className="text-2xl font-extrabold text-foreground mb-2">Payment Successful!</h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Your payment of <span className="font-bold text-foreground">₦{amount}</span> for the{" "}
          <span className="font-bold text-primary">{planName}</span> has been received. Your account will be upgraded shortly.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="w-full bg-white rounded-2xl p-5 shadow-sm border border-border mb-8"
      >
        <div className="flex justify-between py-2 border-b border-border">
          <span className="text-sm text-muted-foreground">Plan</span>
          <span className="text-sm font-semibold text-foreground">{planName}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-border">
          <span className="text-sm text-muted-foreground">Amount Paid</span>
          <span className="text-sm font-semibold text-primary">₦{amount}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-sm text-muted-foreground">Status</span>
          <span className="text-sm font-semibold text-green-600">Successful</span>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        onClick={() => setLocation("/dashboard")}
        className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-full shadow-md hover:brightness-110 active:scale-[0.98] transition-all"
      >
        Back to Dashboard
      </motion.button>

      <p className="text-xs text-muted-foreground mt-6">Bank Wallet © 2026</p>
    </motion.div>
  );
}
