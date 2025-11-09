"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  FileText,
  ClipboardCheck,
  Bot,
  MessageSquare,
  BookOpen,
  Users,
  Calendar,
  Settings,
  HelpCircle,
  User,
  ChevronsLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/dashboard', icon: <LayoutDashboard />, label: 'Dashboard' },
  { href: '/resume-analyzer', icon: <FileText />, label: 'Resume Analyzer' },
  { href: '/poster-analyzer', icon: <ClipboardCheck />, label: 'Poster Analyzer' },
  { href: '/personalized-roadmap', icon: <Bot />, label: 'Personalized Roadmap' },
  { href: '/mock-interview', icon: <MessageSquare />, label: 'Mock Interview' },
  { href: '/learn', icon: <BookOpen />, label: 'Learning Hub' },
  { href: '/social', icon: <Users />, label: 'Social Feed' },
  { href: '/appointments', icon: <Calendar />, label: 'Appointments' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { toggleSidebar, state } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
          <Bot className="h-8 w-8" />
          <span className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            CareerAI
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                asChild
                isActive={pathname === "/profile"}
                tooltip={{ children: "Profile", side: 'right' }}
                >
                <Link href="/profile">
                    <User />
                    <span>Profile</span>
                </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton
                asChild
                isActive={pathname === "/settings"}
                tooltip={{ children: "Settings", side: 'right' }}
                >
                <Link href="/settings">
                    <Settings />
                    <span>Settings</span>
                </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton
                asChild
                isActive={pathname === "/help"}
                tooltip={{ children: "Help", side: 'right' }}
                >
                <Link href="/help">
                    <HelpCircle />
                    <span>Help</span>
                </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton
                onClick={toggleSidebar}
                tooltip={{ children: "Collapse", side: 'right' }}
                >
                <ChevronsLeft className="duration-200 group-data-[collapsible=icon]:rotate-180" />
                <span>Collapse</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
