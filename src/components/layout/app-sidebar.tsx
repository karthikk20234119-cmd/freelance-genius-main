import { Link, useRouterState } from "@tanstack/react-router";
import {
  Sparkles,
  LayoutDashboard,
  Radar,
  PenLine,
  Brain,
  CheckCircle2,
  MousePointerClick,
  Database,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const automation = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Job Hunter", url: "/jobs", icon: Radar },
  { title: "Proposals", url: "/proposals", icon: PenLine },
  { title: "ACE Reflection", url: "/ace", icon: Brain },
  { title: "Approvals", url: "/approvals", icon: CheckCircle2 },
  { title: "Browser Submit", url: "/browser", icon: MousePointerClick },
];

const growth = [
  { title: "RAG Memory", url: "/memory", icon: Database },
  { title: "Client CRM", url: "/clients", icon: Users },
  { title: "Outreach", url: "/outreach", icon: MessageSquare },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

const system = [{ title: "Settings", url: "/settings", icon: Settings }];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (url: string) =>
    url === "/dashboard" ? pathname === url : pathname.startsWith(url);

  const renderGroup = (label: string, items: typeof automation) => (
    <SidebarGroup>
      {!collapsed && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.url}>
              <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                <Link to={item.url} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4" />
                  {!collapsed && <span>{item.title}</span>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <Sidebar collapsible="icon" className="border-r border-border/60">
      <SidebarHeader>
        <Link to="/dashboard" className="flex items-center gap-2 px-2 py-1.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent ring-iris">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-semibold">FreelanceClaw</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                v3 · cockpit
              </span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {renderGroup("Automation", automation)}
        {renderGroup("Growth", growth)}
        {renderGroup("System", system)}
      </SidebarContent>

      <SidebarFooter>
        {!collapsed && (
          <div className="glass mx-2 mb-2 rounded-xl p-3 text-xs">
            <p className="font-medium">Worker offline</p>
            <p className="text-muted-foreground">
              Connect a Python worker in Settings to start scanning.
            </p>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
