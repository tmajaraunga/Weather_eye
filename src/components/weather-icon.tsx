interface WeatherIconProps extends React.SVGProps<SVGSVGElement> {
  iconCode: string;
  description: string;
}

// A subset of icons from https://github.com/basmilius/weather-icons
// MIT Licensed
export default function WeatherIcon({ iconCode, description, ...props }: WeatherIconProps) {
  const iconProps = {
    "aria-label": description,
    role: "img",
    ...props,
    xmlns: "http://www.w3.org/2000/svg",
    width: "100%",
    height: "100%",
    viewBox: "0 0 64 64",
    strokeWidth: "2",
    stroke: "currentColor",
    fill: "none",
    strokeLinecap: "round" as "round",
    strokeLinejoin: "round" as "round",
  };
  
  switch (iconCode) {
    case '01d': // clear-day
      return (
        <svg {...iconProps} className="text-accent">
          <circle cx="32" cy="32" r="8" fill="currentColor" stroke="none" />
          <path d="M32 4.5V9M32 55v4.5M49.53 14.47l-3.18 3.18M17.65 46.35l-3.18 3.18M59.5 32h-4.5M9 32H4.5M49.53 49.53l-3.18-3.18M17.65 17.65l-3.18-3.18" />
        </svg>
      );
    case '01n': // clear-night
      return (
        <svg {...iconProps} className="text-primary">
          <path d="M36.33 5.09A26.93 26.93 0 0 0 32 4.5a27.5 27.5 0 1 0 27.5 27.5 27 27 0 0 0-.59-4.33" />
        </svg>
      );
    case '02d': // partly-cloudy-day
       return (
        <svg {...iconProps}>
            <path className="text-muted-foreground/50" d="M47.5 44.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9 12.83 12.83 0 0 1 24.8-5.3 11.2 11.2 0 0 1 11.2 11.3A9.56 9.56 0 0 1 47.5 44.5Z"/>
            <g className="text-accent">
                <circle cx="32" cy="22" r="8" fill="currentColor" stroke="none"/>
                <path d="M32 1V5.5M32 38.5V43M47.88 7.12l-3.18 3.18M16.3 27.7l-3.18 3.18M55 22H50.5M13.5 22H9M47.88 36.88l-3.18-3.18M16.3 16.3l-3.18-3.18"/>
            </g>
        </svg>
       );
    case '02n': // partly-cloudy-night
      return (
        <svg {...iconProps}>
            <path className="text-muted-foreground/50" d="M47.5 44.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9 12.83 12.83 0 0 1 24.8-5.3 11.2 11.2 0 0 1 11.2 11.3A9.56 9.56 0 0 1 47.5 44.5Z"/>
            <path className="text-primary" d="M36.33 5.09A26.93 26.93 0 0 0 32 4.5a27.5 27.5 0 0 0-21 44.2"/>
        </svg>
      );
    case '03d':
    case '03n':
    case '04d':
    case '04n': // cloudy
      return (
        <svg {...iconProps} className="text-muted-foreground/80">
          <path d="M47.5 44.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9 12.83 12.83 0 0 1 24.8-5.3 11.2 11.2 0 0 1 11.2 11.3A9.56 9.56 0 0 1 47.5 44.5Z"/>
          <path d="M29.5 44.5a7.51 7.51 0 0 1-7.5-7.5c0-4.14 4.5-10.5 7.5-10.5s7.5 6.36 7.5 10.5a7.51 7.51 0 0 1-7.5 7.5Z"/>
        </svg>
      );
    case '09d':
    case '09n': // rain
      return (
        <svg {...iconProps} className="text-primary">
          <path className="text-muted-foreground/50" d="M47.5 34.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9A12.83 12.83 0 0 1 31.1 9.4a11.2 11.2 0 0 1 11.2 11.3 9.56 9.56 0 0 1-4.8 8.3"/>
          <path d="m32 40.5 4 8M24 40.5l4 8M16 40.5l4 8M32 50.5l4 8M24 50.5l4 8M16 50.5l4 8"/>
        </svg>
      );
    case '10d':
    case '10n': // showers
       return (
        <svg {...iconProps}>
          <path className="text-muted-foreground/50" d="M47.5 34.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9A12.83 12.83 0 0 1 31.1 9.4a11.2 11.2 0 0 1 11.2 11.3 9.56 9.56 0 0 1-4.8 8.3"/>
          <path className="text-primary" d="m32 40.5 4 8M24 40.5l4 8M32 50.5l4 8"/>
          {iconCode.includes('d') && <g className="text-accent"><circle cx="28" cy="18" r="5" fill="currentColor" stroke="none"/><path d="M28 1V4M40.23 4.77l-2.23 2.23M44 18h-3M40.23 31.23l-2.23-2.23M28 35v-3M15.77 31.23l2.23-2.23M12 18h3M15.77 4.77l2.23 2.23"/></g>}
          {iconCode.includes('n') && <path className="text-primary" d="M28.31 3.23a21.49 21.49 0 0 0-4.31-.73 22 22 0 1 0 22 22 21.36 21.36 0 0 0-.73-4.31"/>}
        </svg>
      );
    case '11d':
    case '11n': // thunderstorm
      return (
        <svg {...iconProps} className="text-accent">
          <path className="text-muted-foreground/50" d="M47.5 34.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9A12.83 12.83 0 0 1 31.1 9.4a11.2 11.2 0 0 1 11.2 11.3 9.56 9.56 0 0 1-4.8 8.3"/>
          <path d="m29 38-6 8h8l-6 8"/>
        </svg>
      );
    case '13d':
    case '13n': // snow
      return (
        <svg {...iconProps} className="text-primary">
          <path className="text-muted-foreground/50" d="M47.5 34.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9A12.83 12.83 0 0 1 31.1 9.4a11.2 11.2 0 0 1 11.2 11.3 9.56 9.56 0 0 1-4.8 8.3"/>
          <path d="M24.5 42v16m5.66-14.34-11.32 11.32m-1.41-11.32 11.32 11.32m1.41-11.32-11.32-11.32m11.32-1.41 11.32 11.32M41.5 50h-16"/>
        </svg>
      );
    case '50d':
    case '50n': // mist
      return (
        <svg {...iconProps} className="text-muted-foreground/80">
          <path d="M16.5 22.5h31M16.5 30.5h31M16.5 38.5h31M16.5 46.5h31"/>
          <path className="text-muted-foreground/50" d="M47.5 34.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9A12.83 12.83 0 0 1 31.1 9.4a11.2 11.2 0 0 1 11.2 11.3 9.56 9.56 0 0 1-4.8 8.3"/>
        </svg>
      );
    default:
      return ( // fallback icon
        <svg {...iconProps} className="text-muted-foreground/80">
          <path d="M47.5 44.5h-31a9.9 9.9 0 0 1-9.9-9.9 9.78 9.78 0 0 1 9.7-9.9 12.83 12.83 0 0 1 24.8-5.3 11.2 11.2 0 0 1 11.2 11.3A9.56 9.56 0 0 1 47.5 44.5Z"/>
        </svg>
      );
  }
}
