"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import {
  ChevronDown,
  Sword,
  Shield,
  Users,
  Trophy,
  Zap,
  Target,
  Sparkles,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function FeaturesSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const { t } = useTranslation("common");

  // Initialize mounting state
  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize AOS
  useEffect(() => {
    if (mounted) {
      AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        mirror: false,
        offset: 50,
      });
    }
  }, [mounted]);

  const features = [
    {
      id: 0,
      icon: <Sword className="w-4 h-4 sm:w-5 sm:h-5" />,
      titleKey: "featuresSection.features.intenseCombat.title",
      shortDescKey: "featuresSection.features.intenseCombat.shortDesc",
      fullDescKey: "featuresSection.features.intenseCombat.fullDesc",
    },
    {
      id: 1,
      icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5" />,
      titleKey: "featuresSection.features.customGameModes.title",
      shortDescKey: "featuresSection.features.customGameModes.shortDesc",
      fullDescKey: "featuresSection.features.customGameModes.fullDesc",
    },
    {
      id: 2,
      icon: <Users className="w-4 h-4 sm:w-5 sm:h-5" />,
      titleKey: "featuresSection.features.guildSystem.title",
      shortDescKey: "featuresSection.features.guildSystem.shortDesc",
      fullDescKey: "featuresSection.features.guildSystem.fullDesc",
    },
    {
      id: 3,
      icon: <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />,
      titleKey: "featuresSection.features.competitiveRankings.title",
      shortDescKey: "featuresSection.features.competitiveRankings.shortDesc",
      fullDescKey: "featuresSection.features.competitiveRankings.fullDesc",
    },
    {
      id: 4,
      icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5" />,
      titleKey: "featuresSection.features.characterProgression.title",
      shortDescKey: "featuresSection.features.characterProgression.shortDesc",
      fullDescKey: "featuresSection.features.characterProgression.fullDesc",
    },
    {
      id: 5,
      icon: <Target className="w-4 h-4 sm:w-5 sm:h-5" />,
      titleKey: "featuresSection.features.regularUpdates.title",
      shortDescKey: "featuresSection.features.regularUpdates.shortDesc",
      fullDescKey: "featuresSection.features.regularUpdates.fullDesc",
    },
  ];

  // Jangan render sampai component mounted di client
  if (!mounted) {
    return null;
  }

  return (
    <section className="relative min-h-screen py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden font-['Montserrat']">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-0">
        <Image
          src="/assets/images/bg/sec1-min.jpg"
          alt="Features Background"
          fill
          className="object-cover"
          quality={90}
          priority
          sizes="100vw"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/80"></div>
      </div>

      {/* Content */}
      <div className="w-[95%] max-w-[1920px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-14 lg:mb-16">
          {/* Badge */}
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4"
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-primary">
              {t("featuresSection.badge")}
            </span>
          </div>
          {/* Heading */}
          <h2
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="100"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 md:mb-4"
          >
            {t("featuresSection.heading")}
          </h2>
          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
            className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-4"
          >
            {t("featuresSection.description")}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-7">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`group relative 
                bg-card/50 backdrop-blur-lg 
                rounded-lg 
                border border-border/50 
                transition-all duration-300 ease-in-out 
                shadow-[0_4px_24px_0_rgba(0,0,0,0.05)]
                min-h-[80px] 
                ${activeCard === feature.id ? "border-border shadow-xl scale-[1.02]" : "hover:border-border scale-100"}
              `}
              onClick={() =>
                setActiveCard(activeCard === feature.id ? null : feature.id)
              }
            >
              {/* Card Content */}
              <div className="p-3 sm:p-4 md:p-5">
                <div className="flex items-start justify-between gap-3">
                  {/* Icon */}
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-muted flex items-center justify-center flex-shrink-0 text-muted-foreground ring-1 ring-muted/30">
                      {feature.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 leading-tight break-words">
                        {t(feature.titleKey)}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
                        {t(feature.shortDescKey)}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`
                      w-4 h-4 text-muted-foreground flex-shrink-0 
                      transition-transform duration-150 
                      mt-0.5 ${activeCard === feature.id ? "rotate-180" : ""}
                    `}
                  />
                </div>
                {/* Expandable Content */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    activeCard === feature.id
                      ? "max-h-[200px] opacity-100 mt-3"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-border/40 pt-2">
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {t(feature.fullDescKey)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}