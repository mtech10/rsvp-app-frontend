import {
  Ticket,
  CalendarDays,
  Compass,
  Astroid,
  Search,
  Bell,
  Users,
  Mail,
} from "lucide-react";
import { InstagramIcon, XIcon } from "./icons/SocialIcons";

export const navLinks = [
  {
    id: 1,
    name: "Events",
    icon: Ticket,
    to: "/",
  },
  {
    id: 2,
    name: "Calendars",
    icon: CalendarDays,
    to: "/calendars",
  },
  {
    id: 3,
    name: "Discover",
    icon: Compass,
    to: "/discover",
  },
];

export const utilityActions = [
  {
    id: "search",
    name: "Search",
    icon: Search,
    size: 18,
    to: "/search",
  },
];

export const logoConfig = {
  icon: Astroid,
  size: 20,
};

export const footerLinks = [
  {
    id: 1,
    name: "Instagram",
    icon: InstagramIcon,
    to: "https://www.instagram.com",
    size: 18,
  },
  {
    id: 2,
    name: "X",
    icon: XIcon,
    to: "https://x.com",
    size: 18,
  },
  {
    id: 3,
    name: "Gmail",
    icon: Mail,
    to: "https://mail.google.com",
    size: 18,
  },
];
