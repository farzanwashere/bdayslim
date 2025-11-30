import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Heart, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const LoveLetter = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-full max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    <motion.div
                        key="envelope"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="cursor-pointer"
                        onClick={() => setIsOpen(true)}
                    >
                        <Card className="p-12 bg-gradient-to-br from-gray-900/90 to-purple-900/90 border-4 border-pink-500/50 shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                            <div className="text-center">
                                <motion.div
                                    animate={{
                                        y: [0, -10, 0],
                                        rotate: [0, 5, -5, 0]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        repeatType: "reverse"
                                    }}
                                    className="mb-6 inline-block relative"
                                >
                                    <Mail className="w-24 h-24 text-pink-400 mx-auto" />
                                    <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
                                </motion.div>
                                <h3 className="font-crimson text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
                                    A Letter For You
                                </h3>
                                <p className="text-xl text-pink-300 font-crimson">
                                    Click to read this letter 💌
                                </p>
                            </div>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div
                        key="letter"
                        initial={{ scale: 0.8, opacity: 0, rotateX: -90 }}
                        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                        exit={{ scale: 0.8, opacity: 0, rotateX: 90 }}
                        transition={{ type: "spring", duration: 0.8 }}
                    >
                        <Card className="p-8 md:p-12 bg-gradient-to-br from-gray-900/95 to-purple-900/95 border-4 border-pink-500/50 shadow-2xl relative overflow-hidden backdrop-blur-sm">
                            {/* Decorative hearts */}
                            <div className="absolute top-4 right-4 opacity-10">
                                <Heart className="w-32 h-32 text-pink-500 fill-pink-500" />
                            </div>
                            <div className="absolute bottom-4 left-4 opacity-10">
                                <Heart className="w-24 h-24 text-pink-500 fill-pink-500" />
                            </div>

                            <div className="relative z-10">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <h2 className="font-crimson text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-8 text-center">
                                        To my dearest babygirl
                                    </h2>

                                    <div className="space-y-5 text-gray-200 font-crimson text-lg leading-relaxed">
                                        <p className="text-pink-200/90 italic">
                                            I am not the best at writing these things so do not mind if it feels a little cringe because it is just my heart talking.
                                        </p>

                                        <p className="text-purple-200/90">
                                            You have become so close to me that even a single day without talking to you feels strange. <span className="text-pink-300 font-semibold">You are a part of everything I do.</span>
                                        </p>

                                        <p className="text-pink-200/90">
                                            You are the best thing that has happened to me lately and I never want to lose you or let you go. <span className="text-purple-300 font-semibold">Stay with me forever okay.</span> I love you so much and even if you ever feel like I do not show it please know the love is always there.
                                        </p>

                                        <p className="text-purple-200/90">
                                            I know I am not great at expressing myself but I am trying and I will always try to make you happier than ever. If I ever talk in a rude tone or say something wrong I promise it is never from my heart.
                                        </p>

                                        <p className="font-bold text-xl bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent text-center py-4">
                                            All in all I love you so much honey.<br />
                                            Enjoy your day my love ❤️
                                        </p>
                                    </div>

                                    <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
                                        <Button
                                            onClick={() => window.open('https://ig.me/m/farzan.012', '_blank')}
                                            className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-6 py-3 font-semibold"
                                        >
                                            💌 Reply to this letter
                                        </Button>
                                        <Button
                                            onClick={() => setIsOpen(false)}
                                            variant="outline"
                                            className="border-2 border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white transition-colors px-6 py-3"
                                        >
                                            Close Letter
                                        </Button>
                                    </div>
                                </motion.div>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
