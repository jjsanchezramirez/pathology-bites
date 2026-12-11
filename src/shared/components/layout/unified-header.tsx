// src/shared/components/layout/unified-header.tsx
"use client";

import { Button } from "@/shared/components/ui/button";
import { Menu } from "lucide-react";
import { HeaderWsiSearch } from "@/shared/components/layout/header-wsi-search";
import { FontSizeControl } from "@/shared/components/common/font-size-control";
import { ThemeModeToggle } from "@/shared/components/common/theme-mode-toggle";
import { AdminModeToggle } from "@/shared/components/common/admin-mode-toggle";
import { NotificationsHandler } from "@/shared/components/layout/notifications-handler";
import { ProfileDropdown } from "./profile-dropdown";

interface UnifiedHeaderProps {
  onToggleSidebar: () => void;
}

export function UnifiedHeader({ onToggleSidebar }: UnifiedHeaderProps) {
  return (
    <header className="h-16 border-b bg-background/95 backdrop-blur-sm flex items-center px-4 gap-4 shrink-0 z-40">
      {/* Sidebar Toggle */}
      <Button
        data-tutorial="nav-sidebar-toggle"
        variant="ghost"
        size="icon"
        onClick={onToggleSidebar}
        className="text-muted-foreground hover:text-foreground"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Site search (knowledge pages + virtual slides) — left, next to the sidebar toggle */}
      <HeaderWsiSearch />

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right side controls */}
      <div className="flex items-center gap-2">
        {/* Admin Mode Toggle - Only show for admin users */}
        <AdminModeToggle />

        {/* Font Size Control */}
        <div data-tutorial="nav-font-size">
          <FontSizeControl />
        </div>

        {/* Theme Toggle - Always show */}
        <div data-tutorial="nav-theme-toggle">
          <ThemeModeToggle />
        </div>

        {/* Notifications — NotificationsHandler self-gates on auth state */}
        <div data-tutorial="nav-notifications">
          <NotificationsHandler />
        </div>

        {/* Profile Dropdown - Always show */}
        <div data-tutorial="nav-profile">
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
}
