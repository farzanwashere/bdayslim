import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Cake, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoveModal } from "@/components/LoveModal";
import { MemoryGame } from "@/components/MemoryGame";
import { CatClickGame } from "@/components/CatClickGame";
import catHero from "@/assets/cat-hero.png";

const Index = () => {
  const [showLoveModal, setShowLoveModal] = useState(false);
  const [currentGame, setCurrentGame] = useState<"memory" | "catch" | null>(null);

  const birthdayDate = new Date("2025-12-01");
  const now = new Date();
  const daysUntil = Math.ceil((birthdayDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoveModal(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-birthday-cream to-birthday-pink overflow-hidden">
      {/* Floating hearts background */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ x: `${Math.random() * 100}%`, y: "100%" }}
            animate={{ y: "-10%" }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            <Heart className="w-4 h-4 text-primary/20 fill-primary/20" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-6 inline-block"
          >
            <img src={catHero} alt="Birthday Cat" className="w-32 h-32 mx-auto drop-shadow-xl" />
          </motion.div>

          <h1 className="font-crimson text-6xl md:text-8xl font-bold text-foreground mb-4">
            Happiest Birthday
          </h1>
          <motion.h2
            className="font-crimson text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-love-red bg-clip-text text-transparent mb-6"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Babygirl! 🎂
          </motion.h2>

          <div className="flex items-center justify-center gap-4 mb-8">
            <Cake className="w-8 h-8 text-primary" />
            <p className="text-xl md:text-2xl text-muted-foreground font-inter">
              December 1st, 2025
            </p>
            <Sparkles className="w-8 h-8 text-primary" />
          </div>


          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8"
          >
            <Button
              onClick={() => setShowLoveModal(true)}
              className="bg-love-red hover:bg-love-red/90 text-white font-semibold px-8 py-6 text-lg rounded-full"
            >
              Open My Heart 💕
            </Button>
          </motion.div>
        </motion.div>

        {/* Special Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <Card className="p-8 bg-card/80 backdrop-blur-sm border-2 border-primary/20">
            <p className="font-crimson text-2xl text-center text-foreground leading-relaxed">
              "To my dearest Babygirl, you fill my days with joy and my heart with love. 
              Every moment with you is a gift I treasure. Happiest Birthday, my love! 🐱💕"
            </p>
          </Card>
        </motion.div>

        {/* Games Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="font-crimson text-4xl font-bold text-center text-foreground mb-8">
            Play Some Fun! 🎮
          </h3>

          {!currentGame && (
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Card
                  onClick={() => setCurrentGame("memory")}
                  className="p-8 cursor-pointer bg-gradient-to-br from-birthday-pink to-birthday-peach border-none hover:shadow-xl transition-shadow"
                >
                  <div className="text-center">
                    <p className="text-6xl mb-4">🐱</p>
                    <h4 className="font-crimson text-2xl font-bold mb-2">Memory Match</h4>
                    <p className="text-muted-foreground">Find matching pairs!</p>
                  </div>
                </Card>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Card
                  onClick={() => setCurrentGame("catch")}
                  className="p-8 cursor-pointer bg-gradient-to-br from-birthday-peach to-birthday-cream border-none hover:shadow-xl transition-shadow"
                >
                  <div className="text-center">
                    <p className="text-6xl mb-4">🎯</p>
                    <h4 className="font-crimson text-2xl font-bold mb-2">Catch the Cat</h4>
                    <p className="text-muted-foreground">How fast can you click?</p>
                  </div>
                </Card>
              </motion.div>
            </div>
          )}

          {currentGame === "memory" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <MemoryGame />
              <Button
                onClick={() => setCurrentGame(null)}
                variant="outline"
                className="w-full max-w-2xl mx-auto block mt-4"
              >
                Back to Games
              </Button>
            </motion.div>
          )}

          {currentGame === "catch" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CatClickGame />
              <Button
                onClick={() => setCurrentGame(null)}
                variant="outline"
                className="w-full max-w-2xl mx-auto block mt-4"
              >
                Back to Games
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>

      <LoveModal open={showLoveModal} onOpenChange={setShowLoveModal} />
    </div>
  );
};

export default Index;
