import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const VirtualGift = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-full max-w-md mx-auto text-center">
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    <motion.div
                        key="gift-box"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.2, opacity: 0 }}
                        whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
                        className="cursor-pointer"
                        onClick={() => setIsOpen(true)}
                    >
                        <div className="relative inline-block">
                            <Gift className="w-48 h-48 text-love-red mx-auto drop-shadow-2xl" />
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute -top-4 -right-4"
                            >
                                <Sparkles className="w-12 h-12 text-yellow-400" />
                            </motion.div>
                            <p className="mt-4 text-2xl font-crimson font-bold text-foreground">
                                Tap to Unwrap! 🎁
                            </p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="gift-content"
                        initial={{ scale: 0.5, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                    >
                        <Card className="p-8 bg-gradient-to-br from-gray-900/95 to-purple-900/95 border-4 border-pink-500/50 shadow-2xl relative overflow-hidden backdrop-blur-sm">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="mb-6"
                            >
                                <img
                                    src="/samplepicccc.jpg"
                                    alt="Special Gift"
                                    className="w-full h-64 object-cover rounded-lg shadow-md mb-4"
                                />
                            </motion.div>
                            <p className="text-lg text-pink-200/90 mb-6 font-crimson leading-relaxed">
                                You deserve all the love in the world, and today I just want to remind you how special you are to me.
                                <br /><br />
                                Can't wait to meet you in person and hug you! 🤗💕
                            </p>
                            <Button
                                onClick={() => setIsOpen(false)}
                                variant="outline"
                                className="border-2 border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white transition-colors"
                            >
                                Wrap it back up
                            </Button>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
