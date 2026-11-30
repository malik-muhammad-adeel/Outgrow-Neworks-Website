import { siteCopy } from "@/content/site";

type LogoProps = {
  variant?: "full" | "mark";
  className?: string;
};

function Mark({ className, decorative }: { className: string; decorative: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 807 752"
      fill="currentColor"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : siteCopy.global.brandName}
    >
      <path d="M0 0H807V752H720V267L540 87H0Z" />
      <path d="M0 187H516L642 313V752H555V394L418 257H0Z" />
      <path d="M0 347H388L473 432V752H386V523L280 417H0Z" />
    </svg>
  );
}

export function Logo({ variant = "full", className = "" }: LogoProps) {
  if (variant === "mark") {
    return <Mark className={`block h-7 w-7 ${className}`} decorative={false} />;
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark className="block h-7 w-7 shrink-0" decorative />
      <span className="font-sans text-[18px] font-medium">{siteCopy.global.brandName}</span>
    </span>
  );
}
