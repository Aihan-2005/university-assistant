import { useState } from "react";

interface Props {
  onAddField: () => void;
  onSave: (lesson: any) => void;
}

export default function LessonForm({ onAddField, onSave }: Props) {

  const [title, setTitle] = useState("");

  return (
    <div className="flex flex-col gap-4">

      <input
        placeholder="عنوان درس"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2"
      />

      <button
        onClick={onAddField}
        className="border border-[#33CCFF] rounded-lg"
      >
        افزودن فیلد جدید
      </button>

      <button
        onClick={() => onSave({ title })}
        className="bg-[#0099CC] text-white"
      >
        ذخیره
      </button>

    </div>
  );
}
