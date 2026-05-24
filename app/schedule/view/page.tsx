// src/app/schedule/view/page.tsx
"use client";

import ScheduleTable from "@/components/schedule/TableOfOutPut/ScheduleTable";

export default function ScheduleViewPage() {
  return (
    <div
      className="w-full min-h-screen flex flex-col items-center"
      style={{ padding: "24px 20px" }}
    >
      <ScheduleTable />
    </div>
  );
}
