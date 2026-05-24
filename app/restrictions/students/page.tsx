// src/app/restrictions/students/page.tsx
import AttendanceTable from "@/components/restrictions/AttendanceTable";

export default function StudentsAttendancePage() {
  return (
    <div className="w-full h-full flex items-start justify-center p-[20px]">
      <AttendanceTable />
    </div>
  );
}
