

// src/components/layout/sidebarItems.ts
export type SidebarLink = {
  title: string;
  href?: string;
  icon: string;
  subItems?: { title: string; href: string }[];
  barIcon?: string;
};

export const servicesItems: SidebarLink[] = [
  { title: "داشبورد", href: "/dashboard", icon: "/icons/dashboard.svg" },
  { title: "مدیریت اساتید", href: "/professors", icon: "/icons/professors.svg" },
  { title: "مدیریت دروس", href: "/lessons", icon: "/icons/lessons.svg" },
  { title: "مدیریت کلاس‌ها", href: "/classes", icon: "/icons/classrooms.svg" },
  {
    title: "برنامه هفتگی",
    icon: "/icons/schedule.svg",
    barIcon: "/icons/bar.svg",
    subItems: [
      { title: "تولید برنامه هفتگی", href: "/schedule/generate" },
      { title: "مشاهده برنامه‌ها", href: "/schedule/view" }
    ]
  },
  {
    title: "مدیریت محدودیت‌های حضور",
    icon: "/icons/restrictions.svg",
    barIcon: "/icons/bar3.svg",
    subItems: [
      { title: "اعمال محدودیت‌های حضور", href: "/restrictions/apply" },
      { title: "مدیریت محدودیت‌های گروه", href: "/restrictions/group" },
      { title: "مدیریت حضور دانشجویان", href: "/restrictions/students" }
    ]
  },
];

export const accountItems: SidebarLink[] = [
  { title: "حساب من", href: "/account", icon: "/icons/account.svg" },
  { title: "اعلانات", href: "/notifications", icon: "/icons/notifications.svg" },
];

export const getPageTitle = (pathname: string) => {
  const allItems = [...servicesItems, ...accountItems];

  for (const item of allItems) {
    if (item.href === pathname) return item.title;
    if (item.subItems) {
      const subItem = item.subItems.find((sub) => sub.href === pathname);
      if (subItem) return subItem.title;
    }
  }

  return "داشبورد";
};
