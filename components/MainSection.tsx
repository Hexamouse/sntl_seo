"use client";

import { Button } from "@/components/ui/button";
import { PlayCircle, Youtube, Check, Users, Activity, Shield, Wifi } from "lucide-react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "next-i18next";

export default function MainSection() {
  const { t } = useTranslation("common");
  const sectionRef = useRef(null);

  // Track scroll progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const statsY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const stats = [
    {
      icon: <Users className="w-5 h-5" />,
      label: t("totalRegistered"),
      value: "12,543",
      trend: t("account")
    },
    {
      icon: <Activity className="w-5 h-5" />,
      label: t("activePlayers"),
      value: "3,421",
      trend: t("onlineNow")
    },
    {
      icon: <Shield className="w-5 h-5" />,
      label: t("totalGuilds"),
      value: "287",
      trend: t("monthGuild")
    },
    {
      icon: <Wifi className="w-5 h-5" />,
      label: t("serverPing"),
      value: "28ms",
      trend: t("pingExcellent")
    }
  ];

  const features = [t("alwaysUpToDate"), t("serversAsia"), t("freeToPlay")];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background - Parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 w-full h-full -z-0"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/videos/bg_vid.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/85"></div>
      </motion.div>

      {/* Content - Width 95% with Responsive Padding */}
      <div className="w-[95%] max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 xl:py-28 relative z-10">
        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {/* Main Content Grid */}
          <motion.div
            style={{ y: textY, opacity }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center"
          >
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-4 sm:space-y-5 order-2 lg:order-1 text-center lg:text-left"
            >
              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight font-['BBH Sans Bartle']">
                {t("sentinelProject")}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 font-['Montserrat']">
                {t("mainDesc")}
              </p>

              {/* Feature List with Checkmarks */}
              <div className="flex flex-col gap-2 sm:gap-2.5 pt-2 font-['Montserrat']">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-2 justify-center lg:justify-start"
                  >
                    <div className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-3 pt-4 justify-center lg:justify-start"
              >
                <Button size="lg" className="w-full sm:w-auto font-['Montserrat']">
                  <PlayCircle className="w-4 h-4 mr-2" />
                  {t("playNow")}
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto font-['Montserrat']">
                  <Youtube className="w-4 h-4 mr-2" />
                  {t("watchTrailer")}
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Side - Image with Parallax */}
            <motion.div
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative w-full aspect-square max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
                {/* Subtle Glow Effect */}
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl"></div>
                {/* Character Image */}
                <Image
                  src="/assets/images/hero/chr4-min.png"
                  alt="Hero Character"
                  width={600}
                  height={600}
                  className="relative z-10 w-full h-full object-contain animate-float"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Stats Cards Grid - Parallax */}
          <motion.div
            style={{ y: statsY }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4 sm:p-5 md:p-6 hover:border-border transition-colors"
              >
                <div className="flex flex-col gap-3 font-['Montserrat']">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                    {stat.icon}
                  </div>
                  {/* Content */}
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground/70">
                      {stat.trend}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}