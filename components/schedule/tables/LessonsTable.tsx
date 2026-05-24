interface Props {
  lessons: any[];
}

export default function LessonsTable({ lessons }: Props) {

  if (lessons.length === 0)
    return (
      <div className="text-center text-[#A1A3A8]">
        هنوز درسی اضافه نشده
      </div>
    );

  return (
    <div className="border border-[#E0E0E2] rounded-xl overflow-hidden">

      {lessons.map((lesson, i) => (
        <div
          key={i}
          className="flex justify-between border-b border-[#E0E0E2] p-3"
        >
          <span>{lesson.title}</span>
          <span>{lesson.units}</span>
        </div>
      ))}

    </div>
  );
}
