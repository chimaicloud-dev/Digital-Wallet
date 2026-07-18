import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Modal({ isOpen, onClose, children, dismissible = true }: { isOpen: boolean, onClose?: () => void, children: ReactNode, dismissible?: boolean }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm" 
          onClick={() => dismissible && onClose?.()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card w-full max-w-[320px] rounded-[1.5rem] shadow-2xl overflow-hidden p-6 relative"
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
