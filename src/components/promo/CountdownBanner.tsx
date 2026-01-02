import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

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
  title = "Flash Sale",
  subtitle = "Up to 50% off on festive collection",
  ctaText = "Shop Now",
  ctaLink = "/sale",
}: CountdownBannerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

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
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [endDate]);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-background border border-border rounded px-3 py-2 md:px-4 md:py-3 min-w-[48px] md:min-w-[64px] text-center">
        <span className="font-display text-xl md:text-2xl lg:text-3xl font-semibold text-foreground">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] md:text-xs text-muted-foreground mt-1.5 uppercase tracking-wide">
        {label}
      </span>
    </div>
  );

  return (
    <section className="bg-secondary/50 border-y border-border py-6 md:py-8">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Title & Subtitle */}
          <div className="text-center md:text-left">
            <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-medium text-foreground mb-1">
              {title}
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              {subtitle}
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-2 md:gap-3">
            <TimeBlock value={timeLeft.days} label="Days" />
            <span className="text-lg md:text-xl text-muted-foreground font-light">:</span>
            <TimeBlock value={timeLeft.hours} label="Hours" />
            <span className="text-lg md:text-xl text-muted-foreground font-light">:</span>
            <TimeBlock value={timeLeft.minutes} label="Mins" />
            <span className="text-lg md:text-xl text-muted-foreground font-light">:</span>
            <TimeBlock value={timeLeft.seconds} label="Secs" />
          </div>

          {/* CTA Button */}
          <Link to={ctaLink}>
            <Button 
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-2.5 text-sm font-medium"
            >
              {ctaText}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};