import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Spinner } from "@/components/Spinner";
import { getUser, saveUser } from "@/store/user";

export default function MiningStart() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const user = getUser();
      if (user) {
        if (user.planTokens > 0) {
          // Plan-based mining: earn planEarnPerMine (or remaining tokens)
          const earned = Math.min(user.planEarnPerMine, user.planTokens);
          user.balance += earned;
          user.planTokens -= earned;
          user.hasMined = true;
          user.transactions.push({
            id: Math.random().toString(36).substring(2, 9),
            type: 'Mining',
            amount: earned,
            date: new Date().toISOString(),
            status: 'Successful',
          });
        } else {
          // Free miner: one-time ₦96,000
          user.balance = user.miningLimit;
          user.hasMined = true;
          user.transactions.push({
            id: Math.random().toString(36).substring(2, 9),
            type: 'Mining',
            amount: user.miningLimit,
            date: new Date().toISOString(),
            status: 'Successful',
          });
        }
        saveUser(user);
      }
      setLocation("/dashboard");
    }, 3000);

    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[100dvh] bg-white flex flex-col items-center justify-center max-w-[430px] mx-auto"
    >
      <Spinner size="lg" color="primary" />
      <h2 className="text-primary font-medium mt-6 text-lg animate-pulse">
        Starting mining...
      </h2>
    </motion.div>
  );
}
