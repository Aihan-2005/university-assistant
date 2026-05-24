"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import AddLessonToDatabase from "./AddLessonToDatabase";

interface LessonData {
  id: number;
  title: string;
  teacher: string;
  entry: string;
  class: string;
  units: number;
  code: string;
  week: string;
  term: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function LessonsDatabase({ isOpen, onClose }: Props) {
  const [lessons, setLessons] = useState<LessonData[]>([]);
  const [showAddLesson, setShowAddLesson] = useState(false);

  if (!isOpen) return null;

  const handleEdit = (lesson: LessonData) => {
    console.log("Edit lesson:", lesson);
  };

  const handleDelete = (lessonId: number) => {
    setLessons(lessons.filter(l => l.id !== lessonId));
  };

  return (
    <>
      <div 
        className="fixed inset-0 flex items-center justify-center bg-black/30" 
        style={{ zIndex: 50 }}
        dir="rtl"
      >
        <div
          className="bg-white flex flex-col"
          style={{
            width: 900,
            height: 650,
            borderRadius: 25,
            boxShadow: "0px 0px 11.2px 0px #0000001A"
          }}
        >
          {/* HEADER */}
          <div
            className="flex items-center justify-between border-b border-[#E0E0E2] bg-white"
            style={{
              height: 80,
              paddingTop: 10,
              paddingRight: 20,
              paddingBottom: 10,
              paddingLeft: 20,
              borderTopLeftRadius: 25,
              borderTopRightRadius: 25
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center border border-[#E0E0E2] rounded-full"
                style={{ width: 52, height: 52 }}
              >
                <Image 
                  src="/icons/lessonsAdder.svg" 
                  alt="lessons" 
                  width={20} 
                  height={20}
                />
              </div>

              <span style={{ fontSize: 18, color: "#424750", fontWeight: 500 }}>
                دروس
              </span>
            </div>

            <button onClick={onClose} className="hover:opacity-70 transition-opacity">
              <X size={20} color="#424750" />
            </button>
          </div>

          {/* BODY */}
          <div
            style={{
              height: 485,
              paddingTop: 30,
              paddingRight: 10,
              paddingBottom: 30,
              paddingLeft: 10
            }}
          >
            <div className="flex flex-col" style={{ gap: 8 }}>
              {/* TOP SECTION - TITLE & ADD BUTTON */}
              <div className="flex items-center justify-between" style={{ height: 50 }}>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Image 
                      src="/images/lessons.png" 
                      alt="" 
                      width={50} 
                      height={50}
                    />
                    <div className="flex flex-col">
                      <span style={{ fontSize: 16, fontWeight: 700, color: "#424750" }}>
                        پایگاه داده
                      </span>
                      <span style={{ fontSize: 12, color: "#424750" }}>
                        پایگاه
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowAddLesson(true)}
                  className="flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  style={{
                    width: 120,
                    height: 40,
                    borderRadius: 40,
                    padding: 10,
                    background: "#A1A3A8"
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      border: "1.5px solid #FFFFFF",
                      borderRadius: "50%",
                      position: "relative"
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: 6,
                        height: 1.5,
                        background: "#FFFFFF"
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: 1.5,
                        height: 6,
                        background: "#FFFFFF"
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 14, color: "#FFFFFF" }}>
                    افزودن درس
                  </span>
                </button>
              </div>

              {/* TABLE */}
              <div
                style={{
                  width: 880,
                  height: 360,
                  borderRadius: 16,
                  border: "1px solid #E0E0E2",
                  background: "#FFFFFF",
                  overflow: "hidden"
                }}
              >
                {/* TABLE HEADER */}
                <div
                  className="flex items-center"
                  style={{
                    height: 45,
                    paddingRight: 20,
                    paddingLeft: 20,
                    background: "#F3F3F3",
                    borderBottom: "1px solid #E0E0E2"
                  }}
                >
                  <div style={{ width: 100, paddingRight: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      عنوان درس
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      نام مدرس
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      ورودی
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      کلاس
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      تعداد واحد
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      کد درس
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      هفته
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      ترم
                    </span>
                  </div>
                  <div style={{ width: 80, textAlign: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
                      عملیات
                    </span>
                  </div>
                </div>

                {/* TABLE BODY */}
                <div className="overflow-auto" style={{ height: 315 }}>
                  {lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="flex items-center"
                      style={{
                        height: 45,
                        paddingRight: 20,
                        paddingLeft: 20,
                        borderBottom: "1px solid #E0E0E2"
                      }}
                    >
                      <div style={{ width: 100, paddingRight: 10 }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.title}
                        </span>
                      </div>
                      <div style={{ width: 80, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.teacher}
                        </span>
                      </div>
                      <div style={{ width: 80, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.entry}
                        </span>
                      </div>
                      <div style={{ width: 80, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.class}
                        </span>
                      </div>
                      <div style={{ width: 80, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.units}
                        </span>
                      </div>
                      <div style={{ width: 80, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.code}
                        </span>
                      </div>
                      <div style={{ width: 80, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.week}
                        </span>
                      </div>
                      <div style={{ width: 80, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.term}
                        </span>
                      </div>
                      <div style={{ width: 80, display: "flex", justifyContent: "center", gap: 8 }}>
                        <button onClick={() => handleEdit(lesson)} className="hover:opacity-70 transition-opacity">
                          <Image 
                            src="/icons/edit22.svg" 
                            alt="edit" 
                            width={16} 
                            height={16}
                          />
                        </button>
                        <button onClick={() => handleDelete(lesson.id)} className="hover:opacity-70 transition-opacity">
                          <Image 
                            src="/icons/delete22.svg" 
                            alt="delete" 
                            width={16} 
                            height={16}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div
            className="border-t border-[#E0E0E2] bg-white flex items-center justify-end"
            style={{
              height: 85,
              paddingTop: 10,
              paddingRight: 20,
              paddingBottom: 10,
              paddingLeft: 20,
              borderBottomLeftRadius: 25,
              borderBottomRightRadius: 25
            }}
          >
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                style={{
                  width: 100,
                  height: 50,
                  borderRadius: 15,
                  padding: 10,
                  background: "#0099CC"
                }}
              >
                <span style={{ fontSize: 16, color: "#FFFFFF" }}>
                  تایید
                </span>
              </button>

              <button
                onClick={onClose}
                className="flex items-center justify-center gap-2 border hover:bg-gray-50 transition-colors"
                style={{
                  width: 100,
                  height: 50,
                  borderRadius: 15,
                  padding: 10,
                  background: "#FFFFFF",
                  border: "1px solid #E0E0E2"
                }}
              >
                <span style={{ fontSize: 16, color: "#424750" }}>
                  لغو
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ADD LESSON MODAL */}
      {showAddLesson && (
        <AddLessonToDatabase 
          isOpen={showAddLesson} 
          onClose={() => setShowAddLesson(false)} 
        />
      )}
    </>
  );
}




















// "use client";

// import { useState } from "react";
// import { X } from "lucide-react";
// import Image from "next/image";

// interface LessonData {
//   id: number;
//   title: string;
//   teacher: string;
//   entry: string;
//   class: string;
//   units: number;
//   code: string;
//   week: string;
//   term: string;
// }

// interface Props {
//   isOpen: boolean;
//   onClose: () => void;
// }

// export default function LessonsDatabase({ isOpen, onClose }: Props) {
//   const [lessons, setLessons] = useState<LessonData[]>([]);
//   const [showAddLesson, setShowAddLesson] = useState(false);

//   if (!isOpen) return null;

//   const handleEdit = (lesson: LessonData) => {
//     console.log("Edit lesson:", lesson);
//   };

//   const handleDelete = (lessonId: number) => {
//     setLessons(lessons.filter(l => l.id !== lessonId));
//   };

//   return (
//     <>
//       <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50" dir="rtl">
//         <div
//           className="bg-white flex flex-col"
//           style={{
//             width: 900,
//             height: 650,
//             borderRadius: 25,
//             boxShadow: "0px 0px 11.2px 0px #0000001A"
//           }}
//         >
//           {/* HEADER */}
//           <div
//             className="flex items-center justify-between border-b border-[#E0E0E2] bg-white"
//             style={{
//               height: 80,
//               paddingTop: 10,
//               paddingRight: 20,
//               paddingBottom: 10,
//               paddingLeft: 20,
//               borderTopLeftRadius: 25,
//               borderTopRightRadius: 25
//             }}
//           >
//             <div className="flex items-center gap-3">
//               <div
//                 className="flex items-center justify-center border border-[#E0E0E2] rounded-full"
//                 style={{ width: 52, height: 52 }}
//               >
//                 <Image 
//                   src="/icons/lessonsAdder.svg" 
//                   alt="lessons" 
//                   width={12} 
//                   height={12}
//                 />
//               </div>

//               <span style={{ fontSize: 18, color: "#424750" }}>
//                 دروس
//               </span>
//             </div>

//             <button onClick={onClose} className="hover:opacity-70 transition-opacity">
//               <X size={20} color="#424750" />
//             </button>
//           </div>

//           {/* BODY */}
//           <div
//             style={{
//               height: 485,
//               paddingTop: 30,
//               paddingRight: 10,
//               paddingBottom: 30,
//               paddingLeft: 10
//             }}
//           >
//             <div className="flex flex-col" style={{ gap: 8 }}>
//               {/* TOP SECTION - TITLE & ADD BUTTON */}
//               <div className="flex items-center justify-between" style={{ height: 50 }}>
//                 <div className="flex items-center gap-3">
//                   <div className="flex items-center gap-2">
//                     <Image 
//                       src="/images/lessons.png" 
//                       alt="" 
//                       width={50} 
//                       height={50}
//                     />
//                     <div className="flex flex-col">
//                       <span style={{ fontSize: 16, fontWeight: 700, color: "#424750" }}>
//                         پایگاه داده
//                       </span>
//                       <span style={{ fontSize: 12, color: "#424750" }}>
//                         پایگاه
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => setShowAddLesson(true)}
//                   className="flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
//                   style={{
//                     width: 120,
//                     height: 40,
//                     borderRadius: 40,
//                     padding: 10,
//                     background: "#A1A3A8"
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 10,
//                       height: 10,
//                       border: "1.5px solid #FFFFFF",
//                       borderRadius: "50%",
//                       position: "relative"
//                     }}
//                   >
//                     <div
//                       style={{
//                         position: "absolute",
//                         top: "50%",
//                         left: "50%",
//                         transform: "translate(-50%, -50%)",
//                         width: 6,
//                         height: 1.5,
//                         background: "#FFFFFF"
//                       }}
//                     />
//                     <div
//                       style={{
//                         position: "absolute",
//                         top: "50%",
//                         left: "50%",
//                         transform: "translate(-50%, -50%)",
//                         width: 1.5,
//                         height: 6,
//                         background: "#FFFFFF"
//                       }}
//                     />
//                   </div>
//                   <span style={{ fontSize: 14, color: "#FFFFFF" }}>
//                     افزودن درس
//                   </span>
//                 </button>
//               </div>

//               {/* TABLE */}
//               <div
//                 style={{
//                   width: 880,
//                   height: 360,
//                   borderRadius: 16,
//                   border: "1px solid #E0E0E2",
//                   background: "#FFFFFF",
//                   overflow: "hidden"
//                 }}
//               >
//                 {/* TABLE HEADER */}
//                 <div
//                   className="flex items-center"
//                   style={{
//                     height: 45,
//                     paddingRight: 20,
//                     paddingLeft: 20,
//                     background: "#F3F3F3",
//                     borderBottom: "1px solid #E0E0E2"
//                   }}
//                 >
//                   <div style={{ width: 100, paddingRight: 10 }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       عنوان درس
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       نام مدرس
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       ورودی
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       کلاس
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       تعداد واحد
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       کد درس
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       هفته
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       ترم
//                     </span>
//                   </div>
//                   <div style={{ width: 80, textAlign: "center" }}>
//                     <span style={{ fontSize: 12, fontWeight: 700, color: "#424750" }}>
//                       عملیات
//                     </span>
//                   </div>
//                 </div>

//                 {/* TABLE BODY */}
//                 <div className="overflow-auto" style={{ height: 315 }}>
//                   {lessons.map((lesson) => (
//                     <div
//                       key={lesson.id}
//                       className="flex items-center"
//                       style={{
//                         height: 45,
//                         paddingRight: 20,
//                         paddingLeft: 20,
//                         borderBottom: "1px solid #E0E0E2"
//                       }}
//                     >
//                       <div style={{ width: 100, paddingRight: 10 }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.title}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, textAlign: "center" }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.teacher}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, textAlign: "center" }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.entry}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, textAlign: "center" }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.class}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, textAlign: "center" }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.units}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, textAlign: "center" }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.code}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, textAlign: "center" }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.week}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, textAlign: "center" }}>
//                         <span style={{ fontSize: 12, color: "#424750" }}>
//                           {lesson.term}
//                         </span>
//                       </div>
//                       <div style={{ width: 80, display: "flex", justifyContent: "center", gap: 8 }}>
//                         <button onClick={() => handleEdit(lesson)} className="hover:opacity-70 transition-opacity">
//                           <Image 
//                             src="/icons/edit22.svg" 
//                             alt="edit" 
//                             width={16} 
//                             height={16}
//                           />
//                         </button>
//                         <button onClick={() => handleDelete(lesson.id)} className="hover:opacity-70 transition-opacity">
//                           <Image 
//                             src="/icons/delete22.svg" 
//                             alt="delete" 
//                             width={16} 
//                             height={16}
//                           />
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* FOOTER */}
//           <div
//             className="border-t border-[#E0E0E2] bg-white flex items-center justify-end"
//             style={{
//               height: 85,
//               paddingTop: 10,
//               paddingRight: 20,
//               paddingBottom: 10,
//               paddingLeft: 20,
//               borderBottomLeftRadius: 25,
//               borderBottomRightRadius: 25
//             }}
//           >
//             <div className="flex gap-2">
//               <button
//                 onClick={onClose}
//                 className="flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
//                 style={{
//                   width: 100,
//                   height: 50,
//                   borderRadius: 15,
//                   padding: 10,
//                   background: "#0099CC"
//                 }}
//               >
//                 <span style={{ fontSize: 16, color: "#FFFFFF" }}>
//                   تایید
//                 </span>
//               </button>

//               <button
//                 onClick={onClose}
//                 className="flex items-center justify-center gap-2 border hover:bg-gray-50 transition-colors"
//                 style={{
//                   width: 100,
//                   height: 50,
//                   borderRadius: 15,
//                   padding: 10,
//                   background: "#FFFFFF",
//                   border: "1px solid #E0E0E2"
//                 }}
//               >
//                 <span style={{ fontSize: 16, color: "#424750" }}>
//                   لغو
//                 </span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ADD LESSON MODAL - خارج از مودال اصلی */}
//       <AddLessonToDatabase 
//         isOpen={showAddLesson} 
//         onClose={() => setShowAddLesson(false)} 
//       />
//     </>
//   );
// }

// // کامپوننت افزودن درس به پایگاه داده
// function AddLessonToDatabase({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-[60]" dir="rtl">
//       <div
//         className="bg-white flex flex-col"
//         style={{
//           width: 560,
//           height: 600,
//           borderRadius: 25,
//           boxShadow: "0px 0px 11.2px 0px #0000001A"
//         }}
//       >
//         {/* HEADER */}
//         <div
//           className="flex items-center justify-between border-b border-[#E0E0E2] bg-white"
//           style={{
//             height: 75,
//             paddingTop: 10,
//             paddingRight: 20,
//             paddingBottom: 10,
//             paddingLeft: 20,
//             borderTopLeftRadius: 25,
//             borderTopRightRadius: 25
//           }}
//         >
//           <div className="flex items-center gap-3">
//             <div
//               className="flex items-center justify-center border border-[#E0E0E2] rounded-full"
//               style={{ 
//                 width: 52, 
//                 height: 52
//               }}
//             >
//               <Image 
//                 src="/icons/lessonsAdder.svg" 
//                 alt="lesson" 
//                 width={12} 
//                 height={12}
//               />
//             </div>

//             <span style={{ fontSize: 18, color: "#000000" }}>
//               درس
//             </span>
//           </div>

//           <button onClick={onClose} className="hover:opacity-70 transition-opacity">
//             <X size={20} color="#424750" />
//           </button>
//         </div>

//         {/* BODY */}
//         <div
//           style={{
//             height: 450,
//             paddingTop: 25,
//             paddingRight: 10,
//             paddingBottom: 25,
//             paddingLeft: 10
//           }}
//         >
//           <div className="flex gap-5" style={{ height: "100%" }}>
//             {/* RIGHT ICONS */}
//             <div className="flex flex-col justify-between" style={{ paddingTop: 8, paddingBottom: 8 }}>
//               <Image src="/images/hat.png" alt="" width={60} height={60} />
//               <Image src="/images/books.png" alt="" width={60} height={60} />
//               <Image src="/images/human.png" alt="" width={60} height={60} />
//               <Image src="/images/calender.png" alt="" width={60} height={60} />
//               <Image src="/images/board.png" alt="" width={60} height={60} />
//             </div>

//             {/* FORM FIELDS */}
//             <div className="flex flex-col justify-between" style={{ width: 382 }}>
//               {/* نام مدرس */}
//               <div className="flex flex-col gap-2">
//                 <label style={{ fontSize: 14, color: "#424750" }}>
//                   نام مدرس
//                 </label>
//                 <input
//                   type="text"
//                   style={{
//                     width: 382,
//                     height: 45,
//                     borderRadius: 8,
//                     padding: 10,
//                     border: "1px solid #E0E0E2",
//                     background: "#FFFFFF",
//                     outline: "none"
//                   }}
//                   className="focus:border-[#0099CC] transition-colors"
//                 />
//               </div>

//               {/* عنوان درس */}
//               <div className="flex flex-col gap-2">
//                 <label style={{ fontSize: 14, color: "#424750" }}>
//                   عنوان درس
//                 </label>
//                 <input
//                   type="text"
//                   style={{
//                     width: 382,
//                     height: 45,
//                     borderRadius: 8,
//                     padding: 10,
//                     border: "1px solid #E0E0E2",
//                     background: "#FFFFFF",
//                     outline: "none"
//                   }}
//                   className="focus:border-[#0099CC] transition-colors"
//                 />
//               </div>

//               {/* ورودی */}
//               <div className="flex flex-col gap-2">
//                 <label style={{ fontSize: 14, color: "#424750" }}>
//                   ورودی
//                 </label>
//                 <input
//                   type="text"
//                   style={{
//                     width: 382,
//                     height: 45,
//                     borderRadius: 8,
//                     padding: 10,
//                     border: "1px solid #E0E0E2",
//                     background: "#FFFFFF",
//                     outline: "none"
//                   }}
//                   className="focus:border-[#0099CC] transition-colors"
//                 />
//               </div>

//               {/* دروس/هفته */}
//               <div className="flex flex-col gap-2">
//                 <label style={{ fontSize: 14, color: "#424750" }}>
//                   دروس/هفته
//                 </label>
//                 <input
//                   type="text"
//                   style={{
//                     width: 382,
//                     height: 45,
//                     borderRadius: 8,
//                     padding: 10,
//                     border: "1px solid #E0E0E2",
//                     background: "#FFFFFF",
//                     outline: "none"
//                   }}
//                   className="focus:border-[#0099CC] transition-colors"
//                 />
//               </div>

//               {/* کلاس */}
//               <div className="flex flex-col gap-2">
//                 <label style={{ fontSize: 14, color: "#424750" }}>
//                   کلاس
//                 </label>
//                 <input
//                   type="text"
//                   style={{
//                     width: 382,
//                     height: 45,
//                     borderRadius: 8,
//                     padding: 10,
//                     border: "1px solid #E0E0E2",
//                     background: "#FFFFFF",
//                     outline: "none"
//                   }}
//                   className="focus:border-[#0099CC] transition-colors"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* FOOTER */}
//         <div
//           className="border-t border-[#E0E0E2] bg-white flex items-center justify-end"
//           style={{
//             height: 75,
//             paddingTop: 10,
//             paddingRight: 20,
//             paddingBottom: 10,
//             paddingLeft: 20,
//             borderBottomLeftRadius: 25,
//             borderBottomRightRadius: 25
//           }}
//         >
//           <div className="flex gap-2">
//             <button
//               className="flex items-center justify-center hover:opacity-90 transition-opacity"
//               style={{
//                 width: 100,
//                 height: 50,
//                 borderRadius: 15,
//                 padding: 10,
//                 background: "#0099CC"
//               }}
//             >
//               <span style={{ fontSize: 16, color: "#FFFFFF" }}>
//                 تایید
//               </span>
//             </button>

//             <button
//               onClick={onClose}
//               className="flex items-center justify-center border hover:bg-gray-50 transition-colors"
//               style={{
//                 width: 100,
//                 height: 50,
//                 borderRadius: 15,
//                 padding: 10,
//                 background: "#FFFFFF",
//                 border: "1px solid #E0E0E2"
//               }}
//             >
//               <span style={{ fontSize: 16, color: "#424750" }}>
//                 لغو
//               </span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
