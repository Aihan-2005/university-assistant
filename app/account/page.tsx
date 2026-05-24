// // src/app/account/page.tsx

// "use client";

// import ProfileHeader from "@/components/account/ProfileHeader";
// import ProfileInfoCard from "@/components/account/ProfileInfoCard";

// export default function AccountPage() {
//   return (
//     <div className="w-full min-h-screen flex items-start justify-center bg-[#F5F5F5]" style={{ paddingTop: "12px", paddingBottom: "20px" }}>
//       <div
//         className="bg-white rounded-[16px] overflow-hidden"
//         style={{
//           width: "100%",
//         }}
//       >
//         {/* Profile Header with Background */}
//         <ProfileHeader />

//         {/* Profile Info Card */}
//         <div style={{ padding: "0 30px 30px 30px" }}>
//           <ProfileInfoCard />
//         </div>
//       </div>
//     </div>
//   );
// }
// src/app/account/page.tsx

"use client";

import { useState } from "react";
import ProfileHeader from "@/components/account/ProfileHeader";
import ProfileInfoCard from "@/components/account/ProfileInfoCard";

export default function AccountPage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="w-full" style={{ padding: "20px" }}>
      <div className="flex flex-col" style={{ gap: "20px" }}>
        <ProfileHeader />
        <ProfileInfoCard onEditModeChange={setIsEditing} />
      </div>
    </div>
  );
}
