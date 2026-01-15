
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GoogleGenAI, Modality } from "@google/genai";
import { Sparkles, RefreshCw, Heart, Stars, PartyPopper, Play, Volume2 } from 'lucide-react';

interface EndingProps {
  onReset: () => void;
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const Ending: React.FC<EndingProps> = ({ onReset }) => {
  const [wisdom, setWisdom] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const fetchDestinyReading = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Write a short, incredibly sweet birthday blessing for 'Chuzu Boss' (a deeply loved 'Someone Special'). Mention 'chicks' 🐣 and 'yellow hearts' 💛 subtly. Make it sound like a wish from the universe for their best year yet.",
        config: {
          systemInstruction: "You are the Spirit of Joy. Provide a warm, golden birthday blessing for a special person. Tone: Loving, celebratory, and full of light."
        }
      });
      setWisdom(response.text || "Your birthday is the brightest star in my sky. May your year be filled with golden moments and endless love! 🐣💛✨");
    } catch (error) {
      setWisdom("The universe is celebrating its favorite Chuzu today! 🐣💛");
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = async () => {
    if (isSpeaking || !wisdom) return;
    setIsSpeaking(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Say with extreme love and warmth: ${wisdom}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }, // Kore is a sweet, balanced voice
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
        }
        const ctx = audioContextRef.current;
        const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.onended = () => setIsSpeaking(false);
        source.start();
      } else {
        setIsSpeaking(false);
      }
    } catch (e) {
      console.error(e);
      setIsSpeaking(false);
    }
  };

  useEffect(() => {
    fetchDestinyReading();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center text-center space-y-12 py-12 w-full">
      <div className="relative">
        <motion.div animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 5 }} className="text-[11rem] filter drop-shadow-2xl select-none">
          🐣
        </motion.div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl opacity-30 select-none -z-10">💛</div>
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute -inset-10 border-4 border-amber-200/20 rounded-full border-dotted" />
      </div>

      <div className="space-y-4">
        <div className="bg-amber-100 text-amber-600 px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.3em] inline-flex items-center gap-2 shadow-sm border border-amber-200">
          <PartyPopper size={14} /> BEST BIRTHDAY EVER
        </div>
        <h2 className="text-5xl font-pacifico text-rose-900">Happy Birthday!</h2>
        <p className="text-rose-400 font-medium px-8 leading-relaxed italic text-lg">
          "The world is brighter because you're in it, <br/> and my heart is fuller because you're my Chuzu Boss."
        </p>
      </div>

      <motion.div className="bg-white p-10 rounded-[3rem] shadow-[0_40px_80px_rgba(245,158,11,0.15)] border border-amber-50 max-w-sm relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <Sparkles className="absolute top-6 left-6 text-amber-400" size={24} />
        <h4 className="text-amber-500 font-bold mb-4 uppercase tracking-[0.2em] text-[10px]">
          Birthday Blessing 🐣💛
        </h4>
        
        <div className="min-h-[6rem] flex items-center justify-center relative z-10">
          {loading ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
              <RefreshCw className="text-amber-200" size={36} />
            </motion.div>
          ) : (
            <div className="space-y-4">
              <p className="text-rose-900 font-handwritten text-2xl leading-relaxed px-2">
                "{wisdom}"
              </p>
              <button 
                onClick={handleSpeak}
                disabled={isSpeaking}
                className={`flex items-center gap-2 mx-auto px-4 py-2 rounded-full text-xs font-bold transition-all ${isSpeaking ? 'bg-amber-100 text-amber-300' : 'bg-amber-400 text-white shadow-md hover:bg-amber-500'}`}
              >
                {isSpeaking ? <Volume2 size={16} className="animate-bounce" /> : <Play size={16} />}
                {isSpeaking ? "Speaking..." : "Hear Blessing"}
              </button>
            </div>
          )}
        </div>
        
        <button onClick={fetchDestinyReading} disabled={loading} className="mt-8 text-[10px] font-bold text-amber-300 hover:text-amber-500 transition-colors uppercase tracking-[0.4em] flex items-center gap-2 mx-auto">
          <RefreshCw size={12} /> Another Wish
        </button>
      </motion.div>

      <motion.button 
        whileHover={{ scale: 1.05, backgroundColor: "#f59e0b" }} 
        whileTap={{ scale: 0.95 }} 
        onClick={onReset} 
        className="px-14 py-6 bg-rose-500 text-white rounded-[2rem] font-bold text-xl shadow-2xl flex items-center gap-3 transition-colors"
      >
        Party Again <PartyPopper size={22} />
      </motion.button>

      <footer className="pt-8 opacity-40 text-[10px] uppercase tracking-[0.6em] font-bold text-amber-400">
        MY ONLY BOSS &copy; 2024
      </footer>
    </motion.div>
  );
};

export default Ending;
