import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { getUser, saveUser } from "@/store/user";

// earn amounts per plan (total tokens, per-mine amount)
const PLAN_EARN: Record<string, { total: number; perMine: number; minerType: string }> = {
  "Basic Plan":   { total: 172000,  perMine: 24000,  minerType: "Basic Miner"   },
  "Silver Plan":  { total: 380000,  perMine: 48000,  minerType: "Silver Miner"  },
  "Gold Plan":    { total: 640000,  perMine: 72000,  minerType: "Gold Miner"    },
  "Diamond Plan": { total: 1250000, perMine: 120000, minerType: "Diamond Miner" },
};

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();

  const params = new URLSearchParams(window.location.search);
  const planName = params.get("plan") || "Plan";
  const amount   = params.get("amount") || "";

  useEffect(() => {
    // Credit plan tokens to the user account
    const user = getUser();
    const earn = PLAN_EARN[planName];
    if (user && earn) {
      user.planTokens    += earn.total;
      user.planEarnPerMine = earn.perMine;
      user.minerType     = earn.minerType;
      user.hasMined      = false; // allow mining again with new plan
      saveUser(user);
    }
  }, [planName]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-[100dvh] bg-[#f9f5e8] max-w-[430px] mx-auto flex flex-col items-center justify-center px-6"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 }}
        className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6"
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
          <span className="font-bold text-primary">{planName}</span> has been received.
          Your mining tokens have been credited to your account.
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
        {PLAN_EARN[planName] && (
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Mining Tokens</span>
            <span className="text-sm font-semibold text-foreground">
              ₦{PLAN_EARN[planName].total.toLocaleString()}
            </span>
          </div>
        )}
        <div className="flex justify-between py-2">
          <span className="text-sm text-muted-foreground">Status</span>
          <span className="text-sm font-semibold text-green-600">Successful ✓</span>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        onClick={() => setLocation("/dashboard")}
        className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-full shadow-md hover:brightness-110 active:scale-[0.98] transition-all"
      >
        Start Mining Now
      </motion.button>

      <p className="text-xs text-muted-foreground mt-6">Bank Wallet © 2026</p>
    </motion.div>
  );
}
