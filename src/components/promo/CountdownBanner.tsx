import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Flame, Clock, Sparkles } from "lucide-react";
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
      
      // Set urgent mode when less than 24 hours
      const totalHours = newTimeLeft.days * 24 + newTimeLeft.hours;
      setIsUrgent(totalHours < 24);
      
      // Pulse animation every second when urgent
      if (totalHours < 24) {
        setPulse(true);
        setTimeout(() => setPulse(false), 500);
      }
    }, 1000);

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [endDate]);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className={`relative bg-background/20 backdrop-blur-sm rounded-lg px-2 py-1.5 md:px-3 md:py-2 min-w-[42px] md:min-w-[60px]
                      ${isUrgent ? 'animate-pulse-subtle' : ''}`}>
        <span className={`font-display text-lg md:text-3xl font-bold text-primary-foreground
                        ${pulse && isUrgent ? 'scale-110' : 'scale-100'} transition-transform`}>
          {String(value).padStart(2, '0')}
        </span>
        {isUrgent && (
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full animate-ping" />
        )}
      </div>
      <span className="text-[10px] md:text-sm text-primary-foreground/80 mt-0.5 md:mt-1 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  const Separator = () => (
    <span className={`text-lg md:text-3xl font-bold text-primary-foreground/60 mx-0.5 md:mx-1
                    ${pulse ? 'opacity-100' : 'opacity-60'} transition-opacity`}>
      :
    </span>
  );

  return (
    <section className={`relative overflow-hidden py-8 md:py-12
                        ${isUrgent ? 'bg-gradient-to-r from-destructive via-brand-rose to-destructive' 
                                  : 'bg-gradient-to-r from-primary via-brand-maroon to-primary'}`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-float-delayed" />
        {isUrgent && (
          <>
            <Flame className="absolute top-4 left-[10%] w-6 h-6 text-primary-foreground/30 animate-flicker" />
            <Flame className="absolute bottom-4 right-[15%] w-5 h-5 text-primary-foreground/20 animate-flicker-delayed" />
          </>
        )}
        <Sparkles className="absolute top-6 right-[20%] w-4 h-4 text-primary-foreground/30 animate-sparkle" />
        <Sparkles className="absolute bottom-6 left-[25%] w-3 h-3 text-primary-foreground/20 animate-sparkle-delayed" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left: Title & Subtitle */}
          <ScrollReveal direction="left" className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
              {isUrgent ? (
                <Clock className="w-5 h-5 text-primary-foreground animate-pulse" />
              ) : (
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              )}
              <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-primary-foreground/90">
                {isUrgent ? "Hurry! Limited Time" : "Special Offer"}
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground mb-1">
              {title}
            </h2>
            <p className="text-primary-foreground/80 text-sm md:text-base">
              {subtitle}
            </p>
          </ScrollReveal>

          {/* Center: Countdown */}
          <ScrollReveal delay={0.1}>
            <div className="flex items-end gap-1 md:gap-2">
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
          <ScrollReveal direction="right" delay={0.2} className="flex flex-col items-center lg:items-end gap-2">
            <Link to={ctaLink}>
              <Button 
                size="lg" 
                className={`font-semibold shadow-lg hover:shadow-xl transition-all
                          ${isUrgent 
                            ? 'bg-primary-foreground text-destructive hover:bg-primary-foreground/90 animate-bounce-subtle' 
                            : 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'}`}
              >
                {ctaText}
                {isUrgent && <Flame className="ml-2 h-4 w-4" />}
              </Button>
            </Link>
            {isUrgent && (
              <span className="text-xs text-primary-foreground/70 animate-pulse">
                Only a few hours left!
              </span>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};