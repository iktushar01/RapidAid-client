import { SidebarData } from "@/types/sidebar";

export const getClientSidebarData = async (): Promise<SidebarData> => {
  return {
    logo: {
      src: "/logo.png",
      alt: "RapidAid logo",
      title: "RapidAid",
      description: "Emergency Panel",
    },
    navGroups: [
      {
        title: "Main",
        items: [
          {
            label: "Requests",
            icon: "Siren",
            href: "/requests",
          },
          {
            label: "Notifications",
            icon: "Bell",
            href: "/notifications",
          },
          {
            label: "Dashboard",
            icon: "LayoutDashboard",
            href: "/dashboard",
          },
          {
            label: "Settings",
            icon: "Settings",
            href: "/dashboard/settings",
          },
        ],
      },
    ],
  };
};