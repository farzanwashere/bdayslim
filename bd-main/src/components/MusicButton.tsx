import { useState, useRef, useEffect } from "react";
import { Music } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MusicButtonProps {
    className?: string;
}

export const MusicButton = ({ className = "" }: MusicButtonProps) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = new Audio("/music-box.mp3");
        audioRef.current.loop = true;
        audioRef.current.volume = 0.5;

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch((error) => {
                    console.log("Autoplay prevented:", error);
                });
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <Button
            onClick={togglePlay}
            className={`bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 ${className}`}
        >
            <Music className={`w-5 h-5 mr-2 ${isPlaying ? "animate-pulse" : ""}`} />
            {isPlaying ? "Playing..." : "Play Music 🎵"}
        </Button>
    );
};
