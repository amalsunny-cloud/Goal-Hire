import { getApplicationStreak } from "@/lib/dashboard/getApplicationStreak";
import { Application } from "@/types/application";
import { Flame, ArrowRight, Zap, Crown, CalendarCheck } from "lucide-react";
import { useMemo } from "react";

interface StreakTrackerProps {
  applications: Application[];
}

export default function StreakTracker({
  applications,
}: StreakTrackerProps) {
  const streak = useMemo(
    () => getApplicationStreak(applications),
    [applications]
  );

  return (
    <div className="relative overflow-hidden rounded-3xl border md:p-8  border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-200">

      {/* Header */}
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

        <div className="flex items-start gap-4">

          {/* Flame Icon */}
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm bg-olive-100 border border-mist-300/30">
            <Flame
              className="h-7 w-7 text-mist-600"
              strokeWidth={2.2}
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-start tracking-tight text-slate-900">
              Job Search Streak
            </h2>

            <p className="mt-1 text-xs text-slate-500 sm:text-base">
              Consistency today. Opportunities tomorrow.
            </p>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="relative z-10 mt-8 grid grid-cols-1 rounded-2xl bg-white/45  sm:grid-cols-3 p-2 gap-4">

        {/* Current Streak */}
        <div className="flex items-center gap-4 px-5 py-6 sm:flex-col sm:items-center sm:justify-center sm:px-6 bg-mist-800/20 rounded-3xl">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive-100/80">
            <Zap className="h-5 w-5 text-mist-600" />
          </div>

          <div className="text-left sm:text-center">
            <p className="text-sm font-medium text-slate-500">
              Current Streak
            </p>

            <h3 className="mt-1 text-4xl font-bold tracking-tight text-slate-900">
              {streak.currentStreak || "0"}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Day(s)
            </p>
          </div>
        </div>

        {/* Longest Streak */}
        <div className="flex items-center gap-4 px-5 py-6 sm:flex-col sm:items-center sm:justify-center sm:px-6 bg-olive-300/80 rounded-3xl">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist-100/80">
            <Crown className="h-5 w-5 text-mist-500" />
          </div>

          <div className="text-left sm:text-center">
            <p className="text-sm font-medium text-slate-500">
              Longest Streak
            </p>

            <h3 className="mt-1 text-4xl font-bold tracking-tight text-slate-900">
              {streak.longestStreak}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Day(s)
            </p>
          </div>
        </div>

        {/* Applied Today */}
        <div className="flex items-center gap-4 px-5 py-6 sm:flex-col sm:items-center sm:justify-center sm:px-6 bg-mist-700/25 rounded-3xl">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist-100/80">
            <CalendarCheck className="h-5 w-5 text-mist-500" />
          </div>

          <div className="text-left sm:text-center">
            <p className="text-sm font-medium text-slate-500">
              Applied Today
            </p>

            <span
              role="img"
              aria-label={
                streak.appliedToday
                  ? "Applied today"
                  : "Did not apply today"
              }
              className="mt-2 block text-3xl"
            >
              {streak.appliedToday ? "✓" : "✘"}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom message */}
      <div className="relative z-10 mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
        <span className="h-1.5 w-1.5 rounded-full bg-mist-600" />
        Small steps lead to big opportunities.
      </div>
    </div>
  );
}