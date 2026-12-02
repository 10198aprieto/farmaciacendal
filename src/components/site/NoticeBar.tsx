import { useSuspenseQuery } from "@tanstack/react-query";
import { Megaphone } from "lucide-react";
import { contentQuery } from "@/lib/content.functions";

export function NoticeBar() {
  const { notices } = useSuspenseQuery(contentQuery).data;
  const n = notices[0];
  if (!n) return null;
  return (
    <div className="bg-deep px-5 py-2.5 text-center text-sm text-deep-foreground">
      <Megaphone className="mr-2 inline h-4 w-4 text-accent" />
      <strong className="font-semibold">{n.title}</strong>
      {n.body && <span className="text-deep-foreground/80"> — {n.body}</span>}
    </div>
  );
}
