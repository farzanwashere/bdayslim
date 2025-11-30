import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cake, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import confetti from "canvas-confetti";

export const VirtualCake = () => {
    const [candlesLit, setCandlesLit] = useState(true);
    const [blownOut, setBlownOut] = useState(false);

    const handleBlowCandles = () => {
        if (candlesLit) {
            setCandlesLit(false);
            setBlownOut(true);

            // Trigger confetti
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493'],
            });

            // Reset after 3 seconds
            setTimeout(() => {
                setCandlesLit(true);
                setBlownOut(false);
            }, 3000);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto text-center">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <Card className="p-8 bg-gradient-to-br from-gray-900/95 to-purple-900/95 border-4 border-pink-500/50 shadow-2xl backdrop-blur-sm">
                    <h3 className="font-crimson text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-6">
                        Make a Wish! 🎂
                    </h3>

                    <div className="relative inline-block">
                        {/* Cake */}
                        <motion.div
                            animate={blownOut ? { scale: [1, 1.1, 1] } : {}}
                            transition={{ duration: 0.5 }}
                        >
                            <Cake className="w-32 h-32 text-pink-400 mx-auto" />
                        </motion.div>

                        {/* Candle Flames */}
                        <AnimatePresence>
                            {candlesLit && (
                                <>
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            y: [0, -3, 0]
                                        }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.5,
                                            repeat: Infinity,
                                            repeatType: "reverse"
                                        }}
                                        className="absolute -top-8 left-1/2 -translate-x-1/2"
                                    >
                                        <div className="text-4xl">🕯️</div>
                                    </motion.div>
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            y: [0, -3, 0]
                                        }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.5,
                                            repeat: Infinity,
                                            repeatType: "reverse",
                                            delay: 0.1
                                        }}
                                        className="absolute -top-8 left-1/3 -translate-x-1/2"
                                    >
                                        <div className="text-3xl">🕯️</div>
                                    </motion.div>
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            y: [0, -3, 0]
                                        }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.5,
                                            repeat: Infinity,
                                            repeatType: "reverse",
                                            delay: 0.2
                                        }}
                                        className="absolute -top-8 right-1/3 translate-x-1/2"
                                    >
                                        <div className="text-3xl">🕯️</div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>

                        {/* Sparkles when blown out */}
                        <AnimatePresence>
                            {blownOut && (
                                <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    className="absolute -top-4 left-1/2 -translate-x-1/2"
                                >
                                    <Sparkles className="w-12 h-12 text-yellow-400 animate-pulse" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <motion.button
                        onClick={handleBlowCandles}
                        className="mt-8 px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {candlesLit ? "🌬️ Blow the Candles" : "✨ Wish Made!"}
                    </motion.button>

                    {blownOut && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-4 text-pink-300 font-crimson text-lg"
                        >
                            May all your wishes come true! 💖
                        </motion.p>
                    )}
                </Card>
            </motion.div>
        </div>
    );
};
