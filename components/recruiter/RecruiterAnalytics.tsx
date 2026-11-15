import { Recruiter } from "@/types/recruiter";
import { RecruiterCommunication } from "@/types/recruiterCommunication";
import { ChartColumn } from "lucide-react";
import SubStatsCard from "../SubStatsCard";

interface Props {
  recruiters: Recruiter[];
  communications: RecruiterCommunication[];
}

export default function RecruiterAnalytics({
  recruiters,
  communications,
}: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);

  const totalRecruiters = recruiters.length;
  const totalCommunications = communications.length;

  const contactedToday = recruiters.filter((recruiter) => {
    if (!recruiter.lastContact) return false;
    const date = new Date(recruiter.lastContact);
    date.setHours(0, 0, 0, 0);
    return date.getTime() === today.getTime();
  }).length;

  const followUpToday = recruiters.filter((recruiter) => {
    if (!recruiter.nextFollowUp) return false;
    const date = new Date(recruiter.nextFollowUp);
    date.setHours(0, 0, 0, 0);
    return date.getTime() === today.getTime();
  }).length;

  const overdue = recruiters.filter((recruiter) => {
    if (!recruiter.nextFollowUp) return false;
    const date = new Date(recruiter.nextFollowUp);
    date.setHours(0, 0, 0, 0);
    return date.getTime() < today.getTime();
  }).length;

  const contactedThisWeek = recruiters.filter((recruiter) => {
    if (!recruiter.lastContact) return false;
    const date = new Date(recruiter.lastContact);
    date.setHours(0, 0, 0, 0);
    return date >= oneWeekAgo && date <= today;
  }).length;

  const communicationCounts: Record<string, number> = {};

  communications.forEach((communication) => {
    communicationCounts[communication.type] =
      (communicationCounts[communication.type] || 0) + 1;
  });

  const sortedMethods = Object.entries(communicationCounts).sort(
    (a, b) => b[1] - a[1],
  );

  const mostUsedMethod =
    sortedMethods.length > 0 ? sortedMethods[0][0] : "None";

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 h-full">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex gap-4 items-center">
            <div className="w-fit h-fit p-2 rounded-xl bg-mist-600/30 border border-mist-800/30">
              <ChartColumn />
            </div>

            <h2 className="text-xl font-bold tracking-tight text-start text-slate-900 sm:text-2xl">
              Recruiter Analytics
            </h2>
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500 sm:text-sm">
            Track recruiter activity, follow-ups, and communication.
          </p>
        </div>

        <div className="hidden rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 sm:block">
          Insights
        </div>
      </div>

      {/* Stats with varied shades of blue background tones */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SubStatsCard
          title="Total Recruiters"
          value={totalRecruiters}
          tone="blue"
        />

        <SubStatsCard
          title="Communications"
          value={totalCommunications}
          tone="indigo"
        />

        <SubStatsCard title="Contacted Today" value={contactedToday} tone="sky" />

        <SubStatsCard title="Follow-up Today" value={followUpToday} tone="cyan" />

        <SubStatsCard title="Overdue" value={overdue} tone="slate" />

        <SubStatsCard
          title="Contacted This Week"
          value={contactedThisWeek}
          tone="emerald"
        />

        <div className="sm:col-span-2">
          <SubStatsCard title="Top Method" value={mostUsedMethod} tone="olive" />
        </div>
      </div>
    </div>
  );
}
