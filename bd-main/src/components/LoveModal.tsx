import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface LoveModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const LoveModal = ({ open, onOpenChange }: LoveModalProps) => {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [showHearts, setShowHearts] = useState(false);
  const [showLoveMessage, setShowLoveMessage] = useState(false);

  const handleNoHover = () => {
    // Move the button further away with more dramatic movement
    const randomX = Math.random() * 300 - 150;
    const randomY = Math.random() * 300 - 150;
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setShowLoveMessage(true);
    setShowHearts(true);

    // Close modal immediately after showing brief animation
    setTimeout(() => {
      setShowLoveMessage(false);
      onOpenChange(false);
      setShowHearts(false);
    }, 500); // Quick close
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-gray-900/95 to-purple-900/95 border-2 border-pink-500/50 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center py-6"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="mb-6"
          >
            <Heart className="w-20 h-20 mx-auto text-love-red fill-love-red" />
          </motion.div>

          <h2 className="font-crimson text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-8">
            Do you love me?
          </h2>

          <div className="flex flex-col items-center gap-8 relative">
            {showLoveMessage && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-2xl font-bold text-love-red flex items-center gap-2"
              >
                <Heart className="w-8 h-8 fill-love-red animate-bounce" />
                I love you even more!
                <Heart className="w-8 h-8 fill-love-red animate-bounce" style={{ animationDelay: '0.2s' }} />
              </motion.div>
            )}
            <div className="flex gap-4">
              <Button
                onClick={handleYesClick}
                className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-semibold px-8 py-6 text-lg rounded-full z-10 transform transition-transform hover:scale-105"
              >
                Yes! ❤️
              </Button>

              <motion.div
                animate={noButtonPosition}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onHoverStart={handleNoHover}
                onClick={handleNoHover}
                onTouchStart={handleNoHover}
                whileHover={{ scale: 1.1 }}
                className="relative z-0"
              >
                <Button
                  variant="outline"
                  className="border-2 border-foreground/20 font-semibold px-8 py-6 text-lg rounded-full cursor-pointer transition-all duration-300"
                >
                  No
                </Button>
              </motion.div>
            </div>
          </div>

          {showHearts && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 pointer-events-none"
            >
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: "50%", y: "50%", scale: 0 }}
                  animate={{
                    x: `${Math.random() * 100}%`,
                    y: `${Math.random() * 100}%`,
                    scale: [0, 1, 0],
                  }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                  className="absolute"
                >
                  <Heart className="w-6 h-6 text-love-red fill-love-red" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
