import { useLocation } from "wouter";
import { BankIcon } from "@/components/BankIcon";
import { motion } from "framer-motion";
import { getUser } from "@/store/user";

export default function Welcome() {
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    const user = getUser();
    if (user) {
      setLocation("/login");
    } else {
      setLocation("/register");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[100dvh] flex items-center justify-center bg-[#f5f5f5] p-6 max-w-[430px] mx-auto relative"
    >
      <div className="w-full flex flex-col items-center text-center space-y-8">
        <div className="flex flex-col items-center">
          <BankIcon className="w-24 h-24 mb-6 shadow-md" size={48} />
          <h1 className="text-3xl font-bold text-foreground">
            Welcome to <span className="text-primary block mt-1">Bank Wallet</span>
          </h1>
        </div>
        
        <p className="text-muted-foreground text-sm leading-relaxed px-4">
          Securely manage your digital assets and earn through our mining platform. Simple, fast, and secure — all in one wallet.
        </p>

        <div className="w-full pt-8">
          <button
            onClick={handleGetStarted}
            className="w-full block text-center bg-primary text-primary-foreground font-semibold text-lg py-4 rounded-full shadow-lg hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Get Started
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 w-full text-center left-0 right-0">
        <p className="text-xs text-muted-foreground/60">
          © 2026 Bank Wallet &middot; Secure. Smart. Seamless.
        </p>
      </div>
    </motion.div>
  );
}
