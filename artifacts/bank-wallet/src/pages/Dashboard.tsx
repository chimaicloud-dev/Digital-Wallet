import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Pickaxe, Send, Info, InfoIcon } from "lucide-react";
import { BankIcon } from "@/components/BankIcon";
import { Modal } from "@/components/Modal";
import { getUser, User } from "@/store/user";

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  );
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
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
      if (!sessionStorage.getItem("tg_shown")) {
        sessionStorage.setItem("tg_shown", "1");
        setTimeout(() => setShowTelegramModal(true), 600);
      }
    }
  }, [setLocation]);

  if (!user) return null;

  const hasPlanTokens = user.planTokens > 0;

  const handleMine = () => {
    if (hasPlanTokens) {
      // Plan mining — always allowed while tokens remain
      setLocation("/mining-start");
    } else if (!user.hasMined) {
      // Free miner — one time
      setLocation("/mining-start");
    } else {
      setShowMiningLimitModal(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[100dvh] bg-[#f9f5e8] max-w-[430px] mx-auto flex flex-col relative pb-8"
    >
      <div className="p-4 pt-6">
        {/* Balance Card */}
        <div className="bg-primary text-primary-foreground rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <BankIcon size={120} className="bg-transparent" />
          </div>

          <div className="relative z-10">
            <div className="flex justify-between items-center mb-1">
              <span className="text-primary-foreground/70 text-sm font-medium">Wallet Balance</span>
              <Link href="/transactions" className="text-primary-foreground/80 text-xs hover:underline font-medium">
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

            {/* Plan token indicator */}
            {hasPlanTokens && (
              <div className="bg-black/20 rounded-xl px-3 py-2 mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-primary-foreground/90">⛏ Mining Tokens</span>
                <span className="text-sm font-extrabold text-primary-foreground">
                  ₦{user.planTokens.toLocaleString()} left
                </span>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => setLocation("/plans")}
                className="flex-1 bg-black/80 text-white rounded-xl py-3.5 font-bold text-sm tracking-wide shadow-md active:scale-[0.98] transition-transform"
              >
                BUY MINER
              </button>
              <a
                href="https://t.me/+Jw6F2Hjnr6wyNDA0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[52px] bg-black/80 text-white rounded-xl flex items-center justify-center shadow-md active:scale-[0.98] transition-transform"
              >
                <TelegramIcon />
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
            <div className="bg-primary/20 p-3 rounded-xl text-primary-foreground bg-primary mr-4">
              <Pickaxe size={24} className="text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg flex-1 text-left">Mine</span>
            {hasPlanTokens && (
              <span className="text-xs font-bold text-primary mr-2 bg-primary/10 px-2 py-1 rounded-full">
                ACTIVE
              </span>
            )}
            <span className="text-muted-foreground/40">&gt;</span>
          </button>

          <Link href="/withdraw" className="w-full bg-white text-foreground border border-border p-4 rounded-2xl flex items-center shadow-sm active:scale-[0.98] transition-transform block">
            <div className="bg-primary p-3 rounded-xl mr-4">
              <Send size={24} className="text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg flex-1 text-left">Withdraw</span>
            <span className="text-muted-foreground/40">&gt;</span>
          </Link>

          <button
            onClick={() => setShowLearnMoreModal(true)}
            className="w-full bg-white text-foreground border border-border p-4 rounded-2xl flex items-center shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="bg-primary p-3 rounded-xl mr-4">
              <Info size={24} className="text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg flex-1 text-left">Learn More</span>
            <span className="text-muted-foreground/40">&gt;</span>
          </button>
        </div>
      </div>

      <div className="mt-auto pt-8 flex justify-center pb-4">
        <BankIcon className="w-12 h-12 shadow-sm" size={24} />
      </div>

      {/* Telegram Community Modal */}
      <Modal isOpen={showTelegramModal} onClose={() => setShowTelegramModal(false)}>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-[#229ED9] flex items-center justify-center mb-3">
            <TelegramIcon />
          </div>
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

      {/* Mining Limit Modal */}
      <Modal isOpen={showMiningLimitModal} onClose={() => setShowMiningLimitModal(false)}>
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-4">
            <InfoIcon size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2 text-foreground">Mining Limit Reached</h3>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            You have used all your mining tokens. Upgrade your plan to continue earning.
          </p>
          <button
            onClick={() => { setShowMiningLimitModal(false); setLocation("/plans"); }}
            className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-full hover:brightness-110 active:scale-[0.98] transition-transform"
          >
            Buy a Plan
          </button>
        </div>
      </Modal>

      {/* Learn More Modal */}
      <Modal isOpen={showLearnMoreModal} onClose={() => setShowLearnMoreModal(false)}>
        <div className="flex flex-col text-center">
          <div className="w-14 h-14 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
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
