import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Leaf, Gem, Crown, Diamond } from "lucide-react";

const plans = [
  {
    name: "Basic Plan",
    icon: Leaf,
    price: "₦7,000",
    rawAmount: "7,000",
    earn: "₦172,000",
    features: [
      "Access to standard mining speed",
      "Daily mining rewards up to ₦24,000",
      "Withdraw anytime after mining",
    ],
    cardBg: "bg-[#D97706]",
    buttonBg: "bg-black text-white",
    buttonLabel: "Upgrade to Basic",
    textColor: "text-white",
    earnColor: "text-yellow-200",
    featureColor: "text-white/90",
    iconColor: "text-white/70",
  },
  {
    name: "Silver Plan",
    icon: Diamond,
    price: "₦15,000",
    rawAmount: "15,000",
    earn: "₦380,000",
    features: [
      "Double mining speed",
      "Increased daily mining cap",
      "Priority withdrawals",
    ],
    cardBg: "bg-[#1a1f2e]",
    buttonBg: "bg-primary text-primary-foreground",
    buttonLabel: "Upgrade to Silver",
    textColor: "text-white",
    earnColor: "text-yellow-300",
    featureColor: "text-white/70",
    iconColor: "text-white/50",
  },
  {
    name: "Gold Plan",
    icon: Crown,
    price: "₦25,000",
    rawAmount: "25,000",
    earn: "₦640,000",
    features: [
      "3x mining speed",
      "High-profit mining algorithm",
      "Instant withdrawals after mining",
    ],
    cardBg: "bg-[#92400e]",
    buttonBg: "bg-primary text-primary-foreground",
    buttonLabel: "Upgrade to Gold",
    textColor: "text-white",
    earnColor: "text-yellow-300",
    featureColor: "text-white/90",
    iconColor: "text-white/70",
  },
  {
    name: "Diamond Plan",
    icon: Gem,
    price: "₦50,000",
    rawAmount: "50,000",
    earn: "₦1,250,000",
    features: [
      "5x ultra-speed mining",
      "Unlimited daily mining potential",
      "Lifetime withdrawal access",
    ],
    cardBg: "bg-[#6b35c9]",
    buttonBg: "bg-primary text-primary-foreground",
    buttonLabel: "Upgrade to Diamond",
    textColor: "text-white",
    earnColor: "text-yellow-200",
    featureColor: "text-white/90",
    iconColor: "text-white/60",
  },
];

export default function Plans() {
  const [, setLocation] = useLocation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-h-[100dvh] bg-[#f9f5e8] max-w-[430px] mx-auto flex flex-col"
    >
      {/* Header */}
      <div className="px-5 pt-10 pb-6 text-center relative">
        <button
          onClick={() => setLocation("/dashboard")}
          className="text-primary font-semibold text-sm absolute left-5 top-10"
        >
          Back
        </button>
        <h1 className="text-[1.6rem] font-extrabold text-primary leading-tight">
          Upgrade Your Mining Power ⚡
        </h1>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          Unlock higher earnings and faster mining speeds. Choose a plan that suits your financial goal.
        </p>
      </div>

      {/* Plans */}
      <div className="px-4 pb-10 space-y-4">
        {plans.map((plan, i) => {
          const Icon = plan.icon;
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className={`${plan.cardBg} rounded-3xl p-6 shadow-lg`}
            >
              <div className="flex justify-between items-start mb-3">
                <h2 className={`text-xl font-bold ${plan.textColor}`}>
                  {plan.name}
                </h2>
                <Icon size={28} className={plan.iconColor} />
              </div>

              <p className={`text-2xl font-extrabold ${plan.textColor} mb-1`}>
                {plan.price}
              </p>
              <p className={`text-sm font-semibold ${plan.earnColor} mb-4`}>
                💰 Earn up to {plan.earn}
              </p>

              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className={`text-sm flex items-start gap-2 ${plan.featureColor}`}>
                    <span className="mt-0.5">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setLocation(`/buy-plan?plan=${encodeURIComponent(plan.name)}&amount=${encodeURIComponent(plan.rawAmount)}`)}
                className={`w-auto px-7 py-3 rounded-full font-bold text-sm ${plan.buttonBg} shadow-md active:scale-[0.97] transition-transform`}
              >
                {plan.buttonLabel}
              </button>
            </motion.div>
          );
        })}
      </div>

      <p className="text-center text-xs text-gray-400 pb-6">Bank Wallet © 2026</p>
    </motion.div>
  );
}
