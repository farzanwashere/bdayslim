import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

const emojis = ["🐱", "🎂", "💝", "🎈", "🌸", "⭐", "🎀", "💕"];

interface CardType {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MemoryGame = () => {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffledEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledEmojis);
    setFlippedCards([]);
    setMoves(0);
    setIsComplete(false);
  };

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) {
      return;
    }

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [firstId, secondId] = newFlippedCards;

      if (cards[firstId].emoji === cards[secondId].emoji) {
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstId].isMatched = true;
          matchedCards[secondId].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);

          if (matchedCards.every((card) => card.isMatched)) {
            setIsComplete(true);
            toast.success("🎉 You won! Great memory!");
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstId].isFlipped = false;
          resetCards[secondId].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="text-center mb-6">
        <h2 className="font-crimson text-3xl font-bold text-foreground mb-2">
          Memory Match 🐱
        </h2>
        <p className="text-muted-foreground">Moves: {moves}</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Card
              onClick={() => handleCardClick(card.id)}
              className={`aspect-square flex items-center justify-center text-4xl cursor-pointer transition-all ${
                card.isFlipped || card.isMatched
                  ? "bg-gradient-to-br from-birthday-pink to-birthday-peach"
                  : "bg-muted hover:bg-muted/80"
              }`}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: card.isFlipped || card.isMatched ? 0 : 180 }}
                transition={{ duration: 0.3 }}
              >
                {card.isFlipped || card.isMatched ? card.emoji : "?"}
              </motion.div>
            </Card>
          </motion.div>
        ))}
      </div>

      {isComplete && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={initializeGame}
          className="w-full bg-love-red text-white font-semibold py-3 rounded-full hover:bg-love-red/90 transition-colors"
        >
          Play Again 🎮
        </motion.button>
      )}
    </div>
  );
};
