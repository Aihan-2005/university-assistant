// // // src/app/schedule/generate/page.tsx
// // "use client";

// // import { useState } from "react";
// // import Step1Semester from "./steps/Step1Semester";
// // import Step2Lessons from "./steps/Step2Lessons";
// // import Step3Inputs from "./steps/Step3Inputs";
// // import Step4Teachers from "./steps/Step4Teachers";
// // import Step5Students from "./steps/Step5Students";
// // import Step6Generate from "./steps/Step6Generate";

// // export default function GenerateSchedulePage() {
// //   const [step, setStep] = useState(1);

// //   if (step === 1) {
// //     return <Step1Semester onNext={() => setStep(2)} />;
// //   }

// //   if (step === 2) {
// //     return (
// //       <Step2Lessons
// //         onNext={() => setStep(3)}
// //         onBack={() => setStep(1)}
// //       />
// //     );
// //   }

// //   if (step === 3) {
// //     return (
// //       <Step3Inputs
// //         onNext={() => setStep(4)}
// //         onBack={() => setStep(2)}
// //       />
// //     );
// //   }

// //   if (step === 4) {
// //     return (
// //       <Step4Teachers
// //         onNext={() => setStep(5)}
// //         onBack={() => setStep(3)}
// //       />
// //     );
// //   }

// //   if (step === 5) {
// //     return (
// //       <Step5Students
// //         onNext={() => setStep(6)}
// //         onBack={() => setStep(4)}
// //       />
// //     );
// //   }

// //   if (step === 6) {
// //     return (
// //       <Step6Generate
// //         onNext={() => {
// //           // اینجا می‌تونید به صفحه نتیجه یا داشبورد هدایت کنید
// //           console.log('تولید برنامه شروع شد');
// //         }}
// //         onBack={() => setStep(5)}
// //       />
// //     );
// //   }

// //   return null;
// // }



// // src/app/schedule/generate/page.tsx
// "use client";

// import { useState } from "react";
// import Step1Semester from "./steps/Step1Semester";
// import Step2Lessons from "./steps/Step2Lessons";
// import Step3Inputs from "./steps/Step3Inputs";
// import Step4Teachers from "./steps/Step4Teachers";
// import Step5Students from "./steps/Step5Students";
// import Step6Generate from "./steps/Step6Generate";

// export default function GenerateSchedulePage() {
//   const [step, setStep] = useState(1);

//   const renderStep = () => {
//     switch (step) {
//       case 1:
//         return <Step1Semester onNext={() => setStep(2)} />;
//       case 2:
//         return (
//           <Step2Lessons
//             onNext={() => setStep(3)}
//             onBack={() => setStep(1)}
//           />
//         );
//       case 3:
//         return (
//           <Step3Inputs
//             onNext={() => setStep(4)}
//             onBack={() => setStep(2)}
//           />
//         );
//       case 4:
//         return (
//           <Step4Teachers
//             onNext={() => setStep(5)}
//             onBack={() => setStep(3)}
//           />
//         );
//       case 5:
//         return (
//           <Step5Students
//             onNext={() => setStep(6)}
//             onBack={() => setStep(4)}
//           />
//         );
//       case 6:
//         return (
//           <Step6Generate
//             onNext={() => {
//               console.log('تولید برنامه شروع شد');
//               // اینجا می‌تونید به صفحه نتیجه هدایت کنید
//             }}
//             onBack={() => setStep(5)}
//           />
//         );
//       default:
//         return <Step1Semester onNext={() => setStep(2)} />;
//     }
//   };

//   return <div className="w-full h-full">{renderStep()}</div>;
// }



// src/app/schedule/generate/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Step1Semester from "./steps/Step1Semester";
import Step2Lessons from "./steps/Step2Lessons";
import Step3Inputs from "./steps/Step3Inputs";
import Step4Teachers from "./steps/Step4Teachers";
import Step5Students from "./steps/Step5Students";
import Step6Generate from "./steps/Step6Generate";

export default function GenerateSchedulePage() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1Semester onNext={() => setStep(2)} />;
      case 2:
        return (
          <Step2Lessons
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        );
      case 3:
        return (
          <Step3Inputs
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        );
      case 4:
        return (
          <Step4Teachers
            onNext={() => setStep(5)}
            onBack={() => setStep(3)}
          />
        );
      case 5:
        return (
          <Step5Students
            onNext={() => setStep(6)}
            onBack={() => setStep(4)}
          />
        );
      case 6:
        return (
          <Step6Generate
            onNext={() => {
              // هدایت به صفحه نتیجه
              router.push('/schedule/result');
            }}
            onBack={() => setStep(5)}
          />
        );
      default:
        return <Step1Semester onNext={() => setStep(2)} />;
    }
  };

  return <div className="w-full h-full">{renderStep()}</div>;
}
