"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Sparkles, Infinity, Repeat2, Pickaxe, Combine, Cog } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

interface Feature {
  title: string;
  icon: React.ReactNode;
  picture: string[];
  description: string;
}

const features: Feature[] = [
  {
    title: "Infinite Hero",
    icon: <Infinity className="w-5 h-5 text-primary" />,
    picture: ["feature-info1-cha-min.png", "feature-info1-img-min.png"],
    description: "Ratusan hero dari berbagai tempat dan waktu tersedia, dan akan terus diupdate!",
  },
  {
    title: "Swap Hero",
    icon: <Repeat2 className="w-5 h-5 text-primary" />,
    picture: ["feature-info3-cha-min.png", "feature-info3-img-min.png"],
    description: "Lakukan combo dengan mengganti hero di tengah pertarungan.",
  },
  {
    title: "Hero Upgrades",
    icon: <Pickaxe className="w-5 h-5 text-primary" />,
    picture: ["feature-info4-cha-min.png", "feature-info4-img-min.png"],
    description: "Upgrade setiap hero-mu dan jadi yang terkuat.",
  },
  {
    title: "Gear Steal",
    icon: <Cog className="w-5 h-5 text-primary" />,
    picture: ["feature-info2-cha-min.png", "feature-info2-img-min.png"],
    description: "Ambil gear lawan dan ciptakan kombinasi serangan baru.",
  },
  {
    title: "Gear Combination",
    icon: <Combine className="w-5 h-5 text-primary" />,
    picture: ["feature-info5-cha-min.png", "feature-info5-img-min.png"],
    description: "Kombinasikan gear dan buat hero sesuai keinginanmu.",
  },
];

export default function FeaturesSection() {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax hanya di konten
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]); // hanya konten yang bergerak

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen py-16 bg-background/95 flex items-center overflow-hidden font-['Montserrat']"
    >
      {/* Background Tetap Static */}
      <div className="absolute inset-0 -z-0 pointer-events-none">
        <Image
          src="/assets/images/bg/sec5-min.jpg"
          alt="Features Background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/80"></div>
      </div>

      {/* Konten Utama: parallax hanya pada konten */}
      <motion.div 
        className="mx-auto max-w-5xl px-4 relative z-10 w-full"
        style={{ y: contentY }}
      >
        {/* Section Judul */}
        <div className="text-center mb-12">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4"
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-primary">
              Introduce
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-2"
          >
            Game Guides
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-base text-muted-foreground max-w-lg mx-auto"
          >
            Nikmati berbagai fitur seru yang membuat game makin menantang dan asik dimainkan!
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row gap-8"
        >
          {/* Sidebar Menu (Glassmorphism) */}
          <Card className="lg:w-72 w-full shrink-0 border border-border/40 bg-zinc-900/60 backdrop-blur-lg rounded-xl shadow-lg flex flex-col h-full">
            <div className="flex-shrink-0 py-6 flex items-center justify-center">
              <span className="text-xl font-bold text-white tracking-widest">N</span>
            </div>
            <CardContent className="flex-grow flex flex-col justify-center gap-2 px-2 pb-2">
              <nav className="flex flex-col gap-1">
                {features.map((item, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedMenu(idx)}
                    className={`flex items-center w-full px-4 py-3 gap-4 font-semibold text-sm rounded-sm 
                      transition-all duration-200 select-none
                      ${selectedMenu === idx
                        ? "bg-zinc-700/80 text-white shadow border border-primary"
                        : "bg-transparent text-zinc-400 hover:bg-zinc-800/60 hover:text-white border border-transparent"}
                    `}
                    aria-current={selectedMenu === idx}
                  >
                    <span className="w-6 h-6 relative mr-2 flex-shrink-0 rounded-sm bg-muted/50 ring-1 ring-muted/20 flex items-center justify-center">
                      {item.icon}
                    </span>
                    <span className="truncate">{item.title}</span>
                  </motion.button>
                ))}
              </nav>
            </CardContent>
            <div className="flex-shrink-0 py-2 flex items-center justify-center opacity-70"></div>
          </Card>

          {/* Main Panel Glass & Blur */}
          <Card className="flex-1 h-full border border-border/50 bg-zinc-900/65 backdrop-blur-lg rounded-xl shadow-xl px-0 py-0 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMenu}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full flex flex-col md:flex-row gap-8 items-center px-7 py-8"
              >
                {/* Hero Keluar Frame */}
                <motion.div 
                  className="md:w-1/2 flex items-center justify-center"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="relative w-48 md:w-64 h-[300px] md:h-[400px] overflow-visible">
                    <motion.div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        transform: "translate(-50%, -50%) scale(1.5)",
                        width: "100%",
                        height: "100%",
                        zIndex: 2,
                        pointerEvents: "none",
                      }}
                      whileHover={{ scale: 1.6 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={`/assets/images/keyfeatures/${features[selectedMenu].picture[0]}`}
                        alt={features[selectedMenu].title}
                        fill
                        className="object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
                        priority
                        sizes="(max-width: 768px) 256px, 384px"
                      />
                    </motion.div>
                  </div>
                </motion.div>
                {/* Detail Panel */}
                <motion.div 
                  className="flex-1 flex flex-col justify-center gap-5 text-center md:text-left"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                    <span className="w-10 h-10 relative shrink-0 rounded-lg bg-muted/40 ring-1 ring-muted/25 flex items-center justify-center">
                      {features[selectedMenu].icon}
                    </span>
                    <motion.h2 
                      className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-white drop-shadow-lg"
                      layoutId="title"
                    >
                      {features[selectedMenu].title}
                    </motion.h2>
                  </div>
                  <motion.p 
                    className="text-zinc-300 text-lg leading-relaxed"
                    layoutId="description"
                  >
                    {features[selectedMenu].description}
                  </motion.p>
                  <div className="w-full max-w-md h-[140px] md:h-[160px] relative mt-2 mx-auto md:mx-0">
                    <Image
                      src={`/assets/images/keyfeatures/${features[selectedMenu].picture[1]}`}
                      alt={features[selectedMenu].title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 448px"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}