import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Upload, Copy, AlertTriangle, AlertCircle, CheckCircle2 } from "lucide-react";
import { BankIcon } from "@/components/BankIcon";
import { Modal } from "@/components/Modal";
import { Spinner } from "@/components/Spinner";

export default function BuyCode() {
  const [, setLocation] = useLocation();
  const [showNotice, setShowNotice] = useState(true);
  const [fileSelected, setFileSelected] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const accountNumber = "5924605101";

  const handleCopy = () => {
    navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileSelected(true);
    }
  };

  const handlePaid = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setLocation("/payment-failed");
    }, 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[100dvh] bg-[#f5f5f5] max-w-[430px] mx-auto flex flex-col"
    >
      <div className="bg-white px-6 py-6 pb-8 rounded-b-3xl shadow-sm relative z-10 flex flex-col items-center text-center">
        <Link href="/withdraw-code" className="absolute left-4 top-6 text-muted-foreground">
          &lt; Back
        </Link>
        <BankIcon className="w-14 h-14 shadow-sm mb-4" size={28} />
        <h1 className="text-2xl font-bold text-foreground">Buy Withdrawal Code</h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-[280px]">
          Transfer ₦10,000 to the account below to get your withdrawal code.
        </p>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="bg-white border-2 border-primary/20 rounded-2xl p-5 shadow-sm mb-6 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-primary"></div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Account Number</div>
                <div className="text-2xl font-bold text-foreground tracking-tight">{accountNumber}</div>
              </div>
              <button 
                onClick={handleCopy}
                className="bg-primary/10 text-primary p-2.5 rounded-xl active:scale-95 transition-transform"
                title="Copy"
              >
                {copied ? <CheckCircle2 size={24} /> : <Copy size={24} />}
              </button>
            </div>
            
            <div className="h-px bg-border/50 w-full" />
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Bank</div>
                <div className="font-semibold text-foreground">MONIEPOINT MFB</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Amount</div>
                <div className="font-bold text-primary">₦10,000</div>
              </div>
              <div className="col-span-2 pt-1">
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Account Name</div>
                <div className="font-semibold text-foreground">OKEREKE ROYAL EZEH</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 mb-8">
          <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={20} />
          <p className="text-sm text-amber-800 leading-relaxed font-medium">
            He'll dear user copy the website account details for this payment. Use any banks of your choice (e.g., opay, palmpay, GTBank, Zenith, Access, etc.)
          </p>
        </div>

        <div className="mt-auto space-y-3">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange}
            accept="image/*"
            className="hidden" 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className={`w-full border-2 border-primary text-primary bg-white font-bold py-4 rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-sm ${fileSelected ? 'ring-2 ring-primary ring-offset-2' : ''}`}
          >
            <Upload size={20} />
            {fileSelected ? 'Receipt Uploaded' : 'Upload Payment Receipt'}
          </button>

          <button 
            onClick={handlePaid}
            disabled={!fileSelected}
            className={`w-full font-bold text-lg py-4 rounded-full shadow-md transition-all ${
              fileSelected 
                ? 'bg-primary text-primary-foreground hover:brightness-110 active:scale-[0.98]' 
                : 'bg-muted text-muted-foreground cursor-not-allowed opacity-80'
            }`}
          >
            I HAVE PAID
          </button>
        </div>
      </div>

      {/* Notice Modal */}
      <Modal isOpen={showNotice} onClose={() => setShowNotice(false)}>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mb-5">
            <AlertCircle size={36} />
          </div>
          <h3 className="text-xl font-bold mb-4 text-foreground">Important Notice</h3>
          <div className="space-y-3 text-left w-full mb-8">
            <p className="text-sm text-foreground bg-slate-50 p-3 rounded-lg border flex items-start gap-2">
              <span className="text-lg leading-none">🚫</span>
              <span>Do not send payment to any account other than the one displayed on this page.</span>
            </p>
            <p className="text-sm text-foreground bg-slate-50 p-3 rounded-lg border flex items-start gap-2">
              <span className="text-lg leading-none">✅</span>
              <span>You can pay using any bank of your choice — Opay, Palmpay, GTBank, Access, Zenith, and more.</span>
            </p>
          </div>
          <button 
            onClick={() => setShowNotice(false)}
            className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-full hover:brightness-110 active:scale-[0.98] transition-transform"
          >
            Got It
          </button>
        </div>
      </Modal>

      {/* Verifying Modal */}
      <Modal isOpen={isVerifying} dismissible={false}>
        <div className="flex flex-col items-center py-6">
          <Spinner size="lg" color="blue" className="mb-6" />
          <h3 className="text-xl font-bold text-foreground mb-2">Verifying Payment...</h3>
          <p className="text-muted-foreground text-center text-sm">
            Please wait a moment.
          </p>
        </div>
      </Modal>
    </motion.div>
  );
}
