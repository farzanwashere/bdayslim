import { useEffect } from "react";
import { motion } from "framer-motion";

export const FloatingPetals = () => {
    const petals = Array.from({ length: 20 });

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {petals.map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute"
                    initial={{
                        x: `${Math.random() * 100}%`,
                        y: -20,
                        rotate: Math.random() * 360,
                        opacity: 0.6,
                    }}
                    animate={{
                        y: "110vh",
                        rotate: Math.random() * 360 + 720,
                        x: `${Math.random() * 100}%`,
                    }}
                    transition={{
                        duration: Math.random() * 10 + 15,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "linear",
                    }}
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M10 2C10 2 6 6 6 10C6 12.2091 7.79086 14 10 14C12.2091 14 14 12.2091 14 10C14 6 10 2 10 2Z"
                            fill="#FF69B4"
                            opacity="0.6"
                        />
                        <path
                            d="M10 2C10 2 14 6 14 10C14 12.2091 12.2091 14 10 14C7.79086 14 6 12.2091 6 10C6 6 10 2 10 2Z"
                            fill="#FFB6C1"
                            opacity="0.5"
                        />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};
