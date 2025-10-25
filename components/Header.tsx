import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useTranslation } from "next-i18next"
import { Download, LogIn, UserPlus, ChevronDown, Globe, Clock, Trophy, Star } from "lucide-react"


export default function Header() {
  const { t, i18n } = useTranslation('common')
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [rankDropdownOpen, setRankDropdownOpen] = useState(false)
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)
  const [language, setLanguage] = useState(i18n.language?.toUpperCase() || "ID")


  useEffect(() => {
    setLanguage(i18n.language?.toUpperCase() || "ID")
  }, [i18n.language])


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Tambahkan useEffect untuk menutup dropdown ketika klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('.lang-dropdown-container')) {
        setLangDropdownOpen(false)
      }
    }

    if (langDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [langDropdownOpen])


  const languages = [
    { code: "id", name: "Indonesia", flag: "🇮🇩" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "kr", name: "한국어", flag: "🇰🇷" },
    { code: "th", name: "ไทย", flag: "🇹🇭" },
    { code: "tw", name: "繁體中文", flag: "🇹🇼" }
  ]


  const rankMenuItems = [
    { title: t("topPlaytime"), icon: <Clock className="w-4 h-4" />, description: t("mostActivePlayers") },
    { title: t("topGuild"), icon: <Trophy className="w-4 h-4" />, description: t("strongestGuilds") },
    { title: t("topExp"), icon: <Star className="w-4 h-4" />, description: t("highestLevelPlayers") }
  ]


  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code)
    setLanguage(code.toUpperCase())
    setLangDropdownOpen(false)
    router.push(router.asPath, router.asPath, { locale: code })
  }

  // Fungsi toggle untuk dropdown bahasa
  const toggleLangDropdown = () => {
    setLangDropdownOpen(!langDropdownOpen)
  }


  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-lg" : "bg-transparent"
    }`}>
      <div className="w-[95%] max-w-[1920px] mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-auto h-12 flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
              <Image
                src="/assets/images/logo/SENTINEL_PROJECT.png"
                alt="Logo"
                width={80}
                height={32}
                priority
              />
            </div>
          </div>
          {/* Navigation Menu */}
          <nav className="hidden lg:flex items-center space-x-8 font-['Montserrat'] text-sm">
            <a href="#home" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('home')}
            </a>
            <a href="#news" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('news')}
            </a>
            <div 
              className="relative"
              onMouseEnter={() => setRankDropdownOpen(true)}
              onMouseLeave={() => setRankDropdownOpen(false)}
            >
              <button className="text-foreground hover:text-primary transition-colors font-medium flex items-center gap-1">
                {t('rank')}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${rankDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute top-full left-0 mt-2 w-56 transition-all duration-200 origin-top ${
                  rankDropdownOpen
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                <div className="bg-popover/95 backdrop-blur-sm rounded-lg border border-border shadow-lg overflow-hidden">
                  <div className="p-1">
                    {rankMenuItems.map((item, index) => (
                      <a
                        key={index}
                        href="#"
                        className="group flex items-start gap-3 px-3 py-2.5 rounded-md hover:bg-accent transition-colors cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center flex-shrink-0 text-muted-foreground">
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-foreground font-medium text-sm">
                            {item.title}
                          </div>
                          <div className="text-muted-foreground text-xs">
                            {item.description}
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <a href="#heroes" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('heroes')}
            </a>
            <a href="#community" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('community')}
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('about')}
            </a>
          </nav>
          {/* Right Side */}
          <div className="flex items-center gap-3 font-['Montserrat']">
            {/* Language Dropdown - DIUBAH: onClick instead of hover */}
            <div className="relative hidden md:block lang-dropdown-container">
              <button 
                onClick={toggleLangDropdown}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-accent transition-colors"
              >
                <Globe className="w-4 h-4" />
                {language}
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute top-full right-0 mt-2 w-48 transition-all duration-200 origin-top-right ${
                  langDropdownOpen
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                <div className="bg-popover/95 backdrop-blur-sm rounded-lg border border-border shadow-lg overflow-hidden">
                  <div className="p-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                          language === lang.code.toUpperCase()
                            ? "bg-accent text-accent-foreground"
                            : "text-foreground hover:bg-accent"
                        }`}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <div className="flex-1 text-left">
                          <div className="font-medium text-sm">{lang.code.toUpperCase()}</div>
                          <div className="text-xs text-muted-foreground">{lang.name}</div>
                        </div>
                        {language === lang.code.toUpperCase() && (
                          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Actions */}
            <div className="flex items-center gap-2">
              <div className="group relative">
                <Button size="icon" variant="ghost" className="text-foreground hover:bg-accent">
                  <Download className="w-5 h-5" />
                </Button>
                <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-popover border border-border text-foreground text-xs py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                  {t('download')}
                </span>
              </div>
              <div className="group relative">
                <Button size="icon" variant="ghost" className="text-foreground hover:bg-accent">
                  <LogIn className="w-5 h-5" />
                </Button>
                <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-popover border border-border text-foreground text-xs py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                  {t('login')}
                </span>
              </div>
              <div className="group relative">
                <Button size="icon" variant="ghost" className="text-foreground hover:bg-accent">
                  <UserPlus className="w-5 h-5" />
                </Button>
                <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-popover border border-border text-foreground text-xs py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                  {t('register')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}