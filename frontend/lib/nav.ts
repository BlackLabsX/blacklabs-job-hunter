import { LayoutGrid, Search, Sparkles, Briefcase, Mail, Users, BarChart3, Workflow, UserRound, Settings, type LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon; milestone: string; blurb: string };

export const NAV: NavItem[] = [
  { href: "/", label: "Overview", icon: LayoutGrid, milestone: "M0", blurb: "Your search at a glance." },
  { href: "/discover", label: "Discover Jobs", icon: Search, milestone: "M2", blurb: "Search remote jobs from every connected source." },
  { href: "/recommended", label: "Recommended Jobs", icon: Sparkles, milestone: "M3", blurb: "Jobs ranked by how well they match your profile." },
  { href: "/applications", label: "Applications", icon: Briefcase, milestone: "M5", blurb: "Track every application from draft to offer." },
  { href: "/email-center", label: "Email Center", icon: Mail, milestone: "M4", blurb: "Review, edit and approve application emails." },
  { href: "/recruiters", label: "Recruiters", icon: Users, milestone: "M4", blurb: "Public contacts found for each company." },
  { href: "/analytics", label: "Analytics", icon: BarChart3, milestone: "M5", blurb: "Response rates, sources and weekly activity." },
  { href: "/automation", label: "Automation", icon: Workflow, milestone: "M6", blurb: "Schedules, rules and the audit log." },
  { href: "/profile", label: "My Profile", icon: UserRound, milestone: "M1", blurb: "Your resume, skills and job preferences." },
  { href: "/settings", label: "Settings", icon: Settings, milestone: "M0", blurb: "Connections, theme and sending limits." },
];
