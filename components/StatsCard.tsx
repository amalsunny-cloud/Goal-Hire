// StatsCard.tsx

import {
  BriefcaseBusiness,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  CircleDot,
  FileText,
  Gift,
  LucideIcon,
  MessageSquare,
  PhoneCall,
  Users,
  XCircle,
} from "lucide-react";

const iconMap = {
  Total: BriefcaseBusiness,
  Applied: FileText,
  Interview: MessageSquare,
  Offer: Gift,
  Rejected: XCircle,
  "Total Recruiters": Users,
  Communications: MessageSquare,
  "Contacted Today": PhoneCall,
  "Follow-up Today": CalendarClock,
  Overdue: CalendarCheck,
  "Contacted This Week": PhoneCall,
  "Top Method": CheckCircle2,
} as const;

interface StatsCardProps {
  title: keyof typeof iconMap;
  value: string | number;
  tone?: "sky" | "blue" | "indigo" | "cyan" | "slate";
  subtitle?: string;
}

const toneClasses = {
  sky: {
    bg: "bg-white/30 rounded-3xl backdrop-blur-xs  border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-mist-400/20 text-white/70",
    number: "text-slate-900",
  },
  blue: {
    bg: "bg-white/30 rounded-3xl backdrop-blur-xs  border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-mist-400/20 text-white/70",
    number: "text-slate-900",
  },
  indigo: {
    bg: "bg-white/30 rounded-3xl backdrop-blur-xs  border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-mist-400/20 text-white/70",
    number: "text-slate-900",
  },
  cyan: {
    bg: "bg-white/30 rounded-3xl backdrop-blur-xs border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-mist-400/20 text-white/70",
    number: "text-slate-900",
  },
  slate: {
    bg: "bg-white/30 rounded-3xl backdrop-blur-xs border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-mist-400/20 text-white/70",
    number: "text-slate-900",
  },
};

export default function StatsCard({
  title,
  value,
  tone = "blue",
  subtitle,
}: StatsCardProps) {
  
  const currentTone = toneClasses[tone as keyof typeof toneClasses] || toneClasses.blue;
  const Icon = iconMap[title] || CircleDot;

  return (
    <div
      className={`rounded-2xl border p-4 shadow-sm transition-all duration-200 hover:shadow-md ${currentTone.bg}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-mist-700">{title}</p>

        <div
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${currentTone.icon}`}
        >
          <Icon className="h-4 w-4" strokeWidth={2} />
        </div>
      </div>

      <div className="mt-5">
        <h2 className={`text-3xl font-bold tracking-tight ${currentTone.number}`}>
          {value}
        </h2>
      </div>

      <div className="mt-3 h-px bg-slate-200/60" />

      <p className="mt-3 text-xs text-slate-900">
        {subtitle || `${title} overview`}
      </p>
    </div>
  );
}