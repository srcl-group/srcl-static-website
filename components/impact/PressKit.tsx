import { FileText } from "lucide-react";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";

/** Plant Scholar launch press release video (YouTube) and the launch event report PDF.
    Shared by the Plant Scholar page and the Media & Events page. */
const PRESS_RELEASE_VIDEO_ID = "x41JK24972U";
const EVENT_REPORT_PDF = "/assets/plant-scholar/plant-scholar-event-report.pdf";

export function PressReleaseVideoCard({ label }: { label: string }) {
  return <YouTubeEmbed videoId={PRESS_RELEASE_VIDEO_ID} title={label} className="max-w-sm" />;
}

export function EventReportLink({ label }: { label: string }) {
  return (
    <a
      href={EVENT_REPORT_PDF}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/70 px-4 py-2 font-label-caps text-primary transition-colors hover:border-primary"
    >
      <FileText className="size-4" aria-hidden />
      {label}
    </a>
  );
}
