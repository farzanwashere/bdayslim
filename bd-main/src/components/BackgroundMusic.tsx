import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export const BackgroundMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState([0.5]);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Initialize audio
        // We use music-box.mp3 which will be the trimmed version
        audioRef.current = new Audio("/music-box.mp3");
        audioRef.current.loop = true;
        audioRef.current.volume = volume[0];

        // Error handling
        audioRef.current.addEventListener('error', (e) => {
            console.error("Audio playback error:", e);
        });

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume[0];
        }
    }, [volume, isMuted]);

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

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    return (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 bg-background/80 backdrop-blur-sm p-2 rounded-full border border-primary/20 shadow-lg">
            <Button
                variant="ghost"
                size="icon"
                onClick={togglePlay}
                className="rounded-full hover:bg-primary/10"
            >
                <Music className={`w-5 h-5 ${isPlaying ? "animate-pulse text-primary" : "text-muted-foreground"}`} />
            </Button>

            {isPlaying && (
                <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-2 duration-300">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleMute}
                        className="h-8 w-8 rounded-full"
                    >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </Button>
                    <div className="w-20">
                        <Slider
                            value={volume}
                            max={1}
                            step={0.01}
                            onValueChange={setVolume}
                            className="cursor-pointer"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};
