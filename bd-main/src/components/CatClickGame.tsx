import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const CatClickGame = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [catPosition, setCatPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      toast.success(`Game Over! Your score: ${score} 🎉`);
    }
  }, [timeLeft, isPlaying, score]);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCatPosition({
          x: Math.random() * 80 + 10,
          y: Math.random() * 70 + 10,
        });
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const handleCatClick = () => {
    setScore(score + 1);
    setCatPosition({
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 10,
    });
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="text-center mb-6">
        <h2 className="font-crimson text-3xl font-bold text-foreground mb-2">
          Catch the Cat! 🐱
        </h2>
        <div className="flex justify-center gap-8 text-lg font-semibold">
          <p className="text-muted-foreground">Score: {score}</p>
          <p className="text-muted-foreground">Time: {timeLeft}s</p>
        </div>
      </div>

      <Card className="relative h-96 bg-gradient-to-br from-birthday-cream to-muted overflow-hidden mb-4">
        {isPlaying ? (
          <motion.button
            onClick={handleCatClick}
            className="absolute text-6xl cursor-pointer"
            style={{
              left: `${catPosition.x}%`,
              top: `${catPosition.y}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
            }}
          >
            🐱
          </motion.button>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-muted-foreground text-lg">
              {score > 0 ? `Final Score: ${score}!` : "Click Start to begin!"}
            </p>
          </div>
        )}
      </Card>

      <Button
        onClick={startGame}
        disabled={isPlaying}
        className="w-full bg-love-red text-white font-semibold py-6 rounded-full hover:bg-love-red/90 disabled:opacity-50"
      >
        {isPlaying ? "Playing..." : "Start Game 🎮"}
      </Button>
    </div>
  );
};
