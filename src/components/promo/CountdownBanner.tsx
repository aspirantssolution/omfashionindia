import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Flame, Clock, Sparkles, Gift, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownBannerProps {
  endDate: Date;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
}

export const CountdownBanner = ({
  endDate,
  title = "Flash Sale Ends Soon!",
  subtitle = "Up to 50% off on festive collection",
  ctaText = "Shop Now",
  ctaLink = "/sale",
}: CountdownBannerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isUrgent, setIsUrgent] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = endDate.getTime() - new Date().getTime();
      
      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
      
      const totalHours = newTimeLeft.days * 24 + newTimeLeft.hours;
      setIsUrgent(totalHours < 24);
      
      if (totalHours < 24) {
        setPulse(true);
        setTimeout(() => setPulse(false), 500);
      }
    }, 1000);

    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [endDate]);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className={`relative overflow-hidden rounded-xl px-3 py-2 md:px-5 md:py-4 min-w-[50px] md:min-w-[80px]
                      bg-white/10 backdrop-blur-md border border-brand-saffron/30
                      shadow-lg shadow-brand-purple/20
                      ${isUrgent ? 'animate-pulse-subtle border-brand-red/50' : ''}`}>
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                       translate-x-[-100%] animate-shimmer" />
        <span className={`relative font-display text-2xl md:text-4xl font-bold text-white
                        drop-shadow-lg ${pulse && isUrgent ? 'scale-110' : 'scale-100'} transition-transform`}>
          {String(value).padStart(2, '0')}
        </span>
        {isUrgent && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand-red rounded-full animate-ping" />
        )}
      </div>
      <span className="text-[10px] md:text-xs text-white/80 mt-2 uppercase tracking-widest font-medium">
        {label}
      </span>
    </div>
  );

  const Separator = () => (
    <span className={`text-2xl md:text-4xl font-bold text-brand-saffron mx-1 md:mx-2 self-start mt-2 md:mt-4
                    ${pulse ? 'opacity-100' : 'opacity-70'} transition-opacity`}>
      :
    </span>
  );

  return (
    <section className="relative overflow-hidden py-10 md:py-16 bg-gradient-to-r from-brand-purple via-primary to-brand-saffron">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Purple orb - top left */}
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand-purple/40 rounded-full blur-3xl animate-float" />
        {/* Red/maroon orb - center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-float-delayed" />
        {/* Saffron orb - bottom right */}
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-brand-saffron/40 rounded-full blur-3xl animate-float" />
        
        {/* Decorative sparkles */}
        <Sparkles className="absolute top-8 left-[15%] w-5 h-5 text-brand-saffron/60 animate-sparkle" />
        <Star className="absolute bottom-8 left-[35%] w-4 h-4 text-white/40 animate-sparkle-delayed" />
        <Sparkles className="absolute top-12 right-[25%] w-4 h-4 text-white/50 animate-sparkle" />
        <Gift className="absolute bottom-12 right-[10%] w-5 h-5 text-brand-saffron/50 animate-sparkle-delayed" />
        
        {isUrgent && (
          <>
            <Flame className="absolute top-6 left-[8%] w-6 h-6 text-brand-red/60 animate-flicker" />
            <Flame className="absolute bottom-6 right-[12%] w-5 h-5 text-brand-saffron/50 animate-flicker-delayed" />
          </>
        )}
      </div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left: Title & Subtitle */}
          <ScrollReveal direction="left" className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
              {isUrgent ? (
                <Clock className="w-5 h-5 text-brand-saffron animate-pulse" />
              ) : (
                <Sparkles className="w-5 h-5 text-brand-saffron" />
              )}
              <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
                {isUrgent ? "Hurry! Limited Time" : "Special Offer"}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 drop-shadow-lg">
              {title}
            </h2>
            <p className="text-white/80 text-base md:text-lg font-medium">
              {subtitle}
            </p>
          </ScrollReveal>

          {/* Center: Countdown */}
          <ScrollReveal delay={0.1}>
            <div className="flex items-start gap-1 md:gap-2">
              <TimeBlock value={timeLeft.days} label="Days" />
              <Separator />
              <TimeBlock value={timeLeft.hours} label="Hours" />
              <Separator />
              <TimeBlock value={timeLeft.minutes} label="Mins" />
              <Separator />
              <TimeBlock value={timeLeft.seconds} label="Secs" />
            </div>
          </ScrollReveal>

          {/* Right: CTA */}
          <ScrollReveal direction="right" delay={0.2} className="flex flex-col items-center lg:items-end gap-3">
            <Link to={ctaLink}>
              <Button 
                size="lg" 
                className={`font-semibold text-base px-8 py-6 shadow-xl transition-all duration-300
                          bg-brand-saffron text-brand-deep hover:bg-brand-saffron-light
                          hover:shadow-2xl hover:shadow-brand-saffron/30 hover:-translate-y-1
                          ${isUrgent ? 'animate-bounce-subtle' : ''}`}
              >
                {ctaText}
                {isUrgent && <Flame className="ml-2 h-5 w-5" />}
              </Button>
            </Link>
            {isUrgent && (
              <span className="text-sm text-white/80 animate-pulse font-medium">
                🔥 Only a few hours left!
              </span>
            )}
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-purple via-brand-saffron to-brand-purple" />
    </section>
  );
};
