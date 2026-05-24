import Image from "next/image";
import { FaPlus } from "react-icons/fa";

export default function QuickAccessCard() {
  const quickActions = [
    { label: "افزودن استاد", icon: "/icons/addprofessors.svg" },
    { label: "افزودن درس",   icon: "/icons/addLessons.svg"    },
    { label: "افزودن کلاس",  icon: "/icons/addClass.svg"      },
  ];

  return (
    <div className="
      flex-1 
      h-[220px]
      rounded-[25px]
      bg-white
      shadow-[0px_0px_11.2px_rgba(0,0,0,0.1)]
      px-[20px] 
      py-[22px]
    ">
      <div className="w-full h-full flex flex-col gap-[18px]">

        {/* عنوان */}
        <h2 className="text-[13px] font-bold text-black text-right leading-none">
          دسترسی سریع
        </h2>

        {/* دکمه‌ها */}
<div className="flex-1 flex flex-col gap-[8px]">

          {quickActions.map((action, index) => (
            <button
              key={index}
              className="
                w-full 
                h-[46px]
                rounded-[7px]
                border border-[#E0E0E2]
                bg-white
                transition
                flex items-center justify-between
                px-[10px]
              "
            >
              {/* متن + آیکون (راست) */}
              <div className="flex items-center gap-[6px] flex-row-reverse">
                <span className="text-[12px] font-bold text-black leading-none">
                {action.label}
                </span>
                <Image
                  src={action.icon}
                  alt={action.label}
                  width={18}
                  height={13}
                  style={{ filter: "invert(40%) sepia(90%) saturate(500%) hue-rotate(165deg)" }}
                />
              </div>

              {/* دکمه پلاس (چپ) */}
              <div className="
                w-[22px]
                h-[22px]
                rounded-full 
                bg-[#0099CC]
                flex items-center justify-center
                flex-shrink-0
              ">
                <FaPlus size={10} className="text-white" />
              </div>
            </button>
          ))}

        </div>
      </div>
    </div>
  );
}
