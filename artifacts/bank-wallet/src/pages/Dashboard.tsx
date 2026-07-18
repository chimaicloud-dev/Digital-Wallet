import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Pickaxe, Send, Info, InfoIcon } from "lucide-react";
import { BankIcon } from "@/components/BankIcon";
import { Modal } from "@/components/Modal";
import { getUser, User } from "@/store/user";

export default function Dashboard() {
  const [location, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);
  
  const [showMiningLimitModal, setShowMiningLimitModal] = useState(false);
  const [showLearnMoreModal, setShowLearnMoreModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);

  useEffect(() => {
    const u = getUser();
    if (!u) {
      setLocation("/welcome");
    } else {
      setUser(u);
      // Show Telegram modal once per session (not on every dashboard revisit)
      if (!sessionStorage.getItem("tg_shown")) {
        sessionStorage.setItem("tg_shown", "1");
        setTimeout(() => setShowTelegramModal(true), 600);
      }
    }
  }, [setLocation]);

  if (!user) return null;

  const handleMine = () => {
    if (user.hasMined) {
      setShowMiningLimitModal(true);
    } else {
      setLocation("/mining-start");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[100dvh] bg-[#f5f5f5] max-w-[430px] mx-auto flex flex-col relative pb-8"
    >
      <div className="p-4 pt-6">
        {/* Balance Card */}
        <div className="bg-primary text-primary-foreground rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <BankIcon size={120} className="bg-transparent text-white" />
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-1">
              <span className="text-primary-foreground/80 text-sm font-medium">Wallet Balance</span>
              <Link href="/transactions" className="text-primary-foreground/90 text-xs hover:underline">
                Transaction history &gt;
              </Link>
            </div>
            
            <h1 className="text-[2.5rem] font-bold tracking-tight mb-4">
              ₦{user.balance.toLocaleString()}.00
            </h1>
            
            <div className="space-y-0.5 mb-6">
              <p className="text-sm text-primary-foreground/90 font-medium">
                NAME : {user.accountName}
              </p>
              <p className="text-sm text-primary-foreground/90 font-medium">
                Account : {user.accountNumber}
              </p>
              <p className="text-sm text-primary-foreground/90 font-medium pt-1">
                Current miner : {user.minerType}
              </p>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setLocation("/plans")}
                className="flex-1 bg-black text-white rounded-xl py-3.5 font-bold text-sm tracking-wide shadow-md active:scale-[0.98] transition-transform"
              >
                BUY MINER
              </button>
              <a
                href="https://t.me/+Jw6F2Hjnr6wyNDA0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[52px] bg-black text-white rounded-xl flex items-center justify-center shadow-md active:scale-[0.98] transition-transform"
              >
                <Send size={20} className="-ml-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-3">
          <button 
            onClick={handleMine}
            className="w-full bg-white text-foreground border border-border p-4 rounded-2xl flex items-center shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="bg-primary/10 p-3 rounded-xl text-primary mr-4">
              <Pickaxe size={24} />
            </div>
            <span className="font-semibold text-lg flex-1 text-left">Mine</span>
            <span className="text-muted-foreground/40">&gt;</span>
          </button>

          <Link href="/withdraw-code" className="w-full bg-white text-foreground border border-border p-4 rounded-2xl flex items-center shadow-sm active:scale-[0.98] transition-transform block">
            <div className="bg-primary/10 p-3 rounded-xl text-primary mr-4">
              <Send size={24} />
            </div>
            <span className="font-semibold text-lg flex-1 text-left">Withdraw</span>
            <span className="text-muted-foreground/40">&gt;</span>
          </Link>

          <button 
            onClick={() => setShowLearnMoreModal(true)}
            className="w-full bg-white text-foreground border border-border p-4 rounded-2xl flex items-center shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="bg-primary/10 p-3 rounded-xl text-primary mr-4">
              <Info size={24} />
            </div>
            <span className="font-semibold text-lg flex-1 text-left">Learn More</span>
            <span className="text-muted-foreground/40">&gt;</span>
          </button>
        </div>
      </div>

      <div className="mt-auto pt-8 flex justify-center pb-4">
        <BankIcon className="w-12 h-12 shadow-sm" size={24} />
      </div>

      {/* Mining Limit Modal */}
      <Modal isOpen={showMiningLimitModal} onClose={() => setShowMiningLimitModal(false)}>
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
            <InfoIcon size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2 text-foreground">Mining Limit Reached</h3>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            You have already mined ₦{user.miningLimit.toLocaleString()}. Upgrade your plan to continue.
          </p>
          <button 
            onClick={() => setShowMiningLimitModal(false)}
            className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-full hover:brightness-110 active:scale-[0.98] transition-transform"
          >
            OK
          </button>
        </div>
      </Modal>

      {/* Telegram Community Modal */}
      <Modal isOpen={showTelegramModal} onClose={() => setShowTelegramModal(false)}>
        <div className="flex flex-col items-center text-center">
          <div className="text-5xl mb-3">💬</div>
          <h3 className="text-xl font-extrabold mb-3 text-foreground leading-tight">
            Join Our Telegram Community!
          </h3>
          <p className="text-muted-foreground text-sm mb-2 leading-relaxed">
            Stay updated on bonuses, mining tips, and giveaways.
          </p>
          <p className="text-foreground text-sm font-bold mb-6">
            Join our Telegram channel now!
          </p>
          <div className="flex gap-3 w-full">
            <a
              href="https://t.me/+Jw6F2Hjnr6wyNDA0"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowTelegramModal(false)}
              className="flex-1 bg-primary text-primary-foreground font-bold py-3.5 rounded-full text-center hover:brightness-110 active:scale-[0.98] transition-all shadow-md"
            >
              Join Now
            </a>
            <button
              onClick={() => setShowTelegramModal(false)}
              className="flex-1 bg-[#6b7280] text-white font-bold py-3.5 rounded-full hover:bg-[#5a6270] active:scale-[0.98] transition-all"
            >
              Later
            </button>
          </div>
        </div>
      </Modal>

      {/* Learn More Modal */}
      <Modal isOpen={showLearnMoreModal} onClose={() => setShowLearnMoreModal(false)}>
        <div className="flex flex-col text-center">
          <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <InfoIcon size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2 text-foreground">About Bank Wallet</h3>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            Bank Wallet is a seamless platform combining secure digital asset management with daily mining rewards. Start with our Free Miner or upgrade to increase your daily earning potential.
          </p>
          <button 
            onClick={() => setShowLearnMoreModal(false)}
            className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-full hover:brightness-110 active:scale-[0.98] transition-transform"
          >
            Got it
          </button>
        </div>
      </Modal>

    </motion.div>
  );
}
