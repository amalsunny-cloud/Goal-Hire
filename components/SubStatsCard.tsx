// SubStatsCard.tsx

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

interface SubStatsCardProps {
  title: keyof typeof iconMap;
  value: string | number;
  tone?: "sky" | "blue" | "indigo" | "cyan" | "slate" | "emerald" | "olive";
  subtitle?: string;
}

const toneClasses = {
  // contacted today
  sky: {
    bg: "bg-linear-to-r from-olive-900/30 to-mist-300 rounded-3xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-olive-200/50 text-olive-500",
    number: "text-slate-900",
  },
  // total recruiters 
  blue: {
    bg: "bg-linear-to-r from-olive-300/50 to-mist-300/80 rounded-3xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-olive-400/20 text-olive-500",
    number: "text-slate-900",
  },
  // communications
  indigo: {
    bg: "bg-linear-to-r from-olive-900/30 to-mist-300 rounded-3xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-olive-200/50 text-olive-500",
    number: "text-slate-900",
  },
  // follow-up
  cyan: {
    bg: "bg-linear-to-r from-olive-300/50 to-mist-300/80 rounded-3xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-olive-400/20 text-olive-500",
    number: "text-slate-900",
  },

  // overdue
  slate: {
    bg: "bg-linear-to-r from-olive-300/50 to-mist-300/80 rounded-3xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-olive-400/20 text-olive-500",
    number: "text-slate-900",
  },
  // contacted this week
  emerald: {
    bg: "bg-linear-to-r from-olive-900/30 to-mist-300 rounded-3xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-olive-200/50 text-olive-500",
    number: "text-slate-900",
  },
  // most used method
  olive: {
    bg: "bg-linear-to-r from-olive-950/30 to-mist-500/40 rounded-3xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.35)]",
    icon: "bg-olive-200/50 text-olive-500",
    number: "text-slate-900",
  },
};

export default function subStatsCard({
  title,
  value,
  tone = "blue",
  subtitle,
}: SubStatsCardProps) {
  
  const currentTone = toneClasses[tone as keyof typeof toneClasses] || toneClasses.blue;
  const Icon = iconMap[title] || CircleDot;

  return (
    <div
      className={`rounded-2xl border p-4 shadow-sm transition-all duration-200 hover:shadow-md ${currentTone.bg}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-700">{title}</p>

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

      <div className="mt-3 h-px bg-linear-to-r from-slate-600/20 to-mist-800/20" />

      <p className="mt-3 text-xs text-slate-500">
        {subtitle || `${title} overview`}
      </p>
    </div>
  );
}