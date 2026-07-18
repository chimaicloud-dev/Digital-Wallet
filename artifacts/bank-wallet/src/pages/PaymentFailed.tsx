import { Link } from "wouter";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

export default function PaymentFailed() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-[100dvh] bg-[#f5f5f5] p-5 max-w-[430px] mx-auto flex flex-col justify-center relative"
    >
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-destructive/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-2 bg-destructive"></div>
        
        <div className="flex flex-col items-center text-center mt-4">
          <div className="w-20 h-20 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-6">
            <XCircle size={48} strokeWidth={2.5} />
          </div>
          
          <h1 className="text-2xl font-bold text-destructive mb-3">Payment Failed</h1>
          <p className="text-muted-foreground text-sm leading-relaxed px-2">
            We could not confirm your payment. Please try again or contact support if your money was debited.
          </p>
        </div>

        <div className="my-8 border-y border-border/60 py-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-medium text-sm">Amount:</span>
            <span className="font-bold text-foreground text-lg">₦10,000</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-medium text-sm">Status:</span>
            <span className="font-bold text-destructive bg-destructive/10 px-3 py-1 rounded-full text-sm">Failed</span>
          </div>
        </div>

        <div className="space-y-3">
          <Link 
            href="/buy-code" 
            className="w-full block text-center bg-destructive text-destructive-foreground font-bold text-lg py-4 rounded-full shadow-md hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Retry Payment
          </Link>
          <Link 
            href="/dashboard" 
            className="w-full block text-center bg-slate-100 text-slate-700 font-bold text-lg py-4 rounded-full hover:bg-slate-200 active:scale-[0.98] transition-all"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>

      <div className="mt-10 text-center space-y-4 pb-8">
        <p className="text-xs text-muted-foreground/80 px-6 leading-relaxed">
          If you were debited and this message remains, contact <span className="font-medium text-foreground">support@Oficialsupport01</span> with your transaction details.
        </p>
        <p className="text-xs font-medium text-muted-foreground/60">
          Bank Wallet © 2026
        </p>
      </div>
    </motion.div>
  );
}
