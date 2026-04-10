import { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, Wrench, ClipboardList, FileText, Image, FileSpreadsheet, Calendar, Clock, Bell, Search, Settings, LogOut, ChevronRight, X, Cog, PanelLeftClose, PanelLeftOpen, } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const navSections = [
  {
    title: 'Main',
    items: [{ label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' }],
  },
  {
    title: 'Management',
    items: [
      { label: 'Client Management', icon: Users, href: '/clients' },
      { label: 'Technician Management', icon: Wrench, href: '/technicians' },
      { label: 'Job / Work Orders', icon: ClipboardList, href: '/jobs' },
      { label: 'Inspection & Reports', icon: FileText, href: '/reports' },
      { label: 'Image Gallery', icon: Image, href: '/gallery' },
      { label: 'Quotation Management', icon: FileSpreadsheet, href: '/quotations' },
      { label: 'AMC Management', icon: Calendar, href: '/amc' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Attendance', icon: Clock, href: '/attendance' },
      { label: 'Notifications', icon: Bell, href: '/notifications', badge: 3 },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Search & History', icon: Search, href: '/search' },
      { label: 'Appearance', icon: Settings, href: '/settings/appearance' },
      { label: 'Settings', icon: Settings, href: '/settings/users', roles: ['super_admin'] },
    ],
  },
];

const COLLAPSE_STORAGE_KEY = 'vdt.sidebar.collapsed';

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout, hasRole } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [navQuery, setNavQuery] = useState('');

  useEffect(() => {
    const saved = window.localStorage.getItem(COLLAPSE_STORAGE_KEY);
    setIsCollapsed(saved === 'true');
  }, []);

  useEffect(() => {
    window.localStorage.setItem(COLLAPSE_STORAGE_KEY, String(isCollapsed));
  }, [isCollapsed]);

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'super_admin':
        return 'bg-sidebar-primary text-sidebar-primary-foreground';
      case 'office_staff':
        return 'bg-teal-500 text-white';
      case 'technician':
        return 'bg-amber-500 text-white';
      default:
        return 'bg-sidebar-accent text-sidebar-accent-foreground';
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'super_admin':
        return 'Admin';
      case 'office_staff':
        return 'Office Staff';
      case 'technician':
        return 'Technician';
      default:
        return role;
    }
  };

  const filteredSections = useMemo(() => {
    const query = navQuery.trim().toLowerCase();
    const sections = navSections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => !item.roles || hasRole(item.roles)),
      }))
      .filter((section) => section.items.length > 0);

    if (!query) return sections;

    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            item.label.toLowerCase().includes(query) ||
            section.title.toLowerCase().includes(query)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [hasRole, navQuery]);

  return (
    <aside
      className={cn(
        'fixed lg:static inset-y-0 left-0 z-50 text-sidebar-foreground transition-transform duration-300 ease-in-out flex flex-col',
        'relative overflow-hidden',
        'bg-sidebar/95 supports-[backdrop-filter]:bg-sidebar/85 backdrop-blur-3xl',
        'border-r border-white/15 lg:border lg:border-white/15 lg:rounded-3xl',
        'shadow-[0_10px_40px_rgb(0,0,0,0.18)] lg:shadow-[0_18px_60px_rgb(0,0,0,0.18)]',
        'before:absolute before:inset-0 before:pointer-events-none before:bg-gradient-to-b before:from-sidebar-primary/6 before:via-transparent before:to-transparent',
        'after:absolute after:inset-0 after:pointer-events-none after:bg-sidebar-accent/30',
        isCollapsed ? 'w-20' : 'w-72',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}
    >
      <div className="absolute inset-0 pointer-events-none opacity-60 mix-blend-overlay bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.25),transparent_45%),radial-gradient(circle_at_90%_10%,rgba(14,165,233,0.18),transparent_35%)]" />
      {/* Logo Section */}
      <div className={cn('relative h-16 flex items-center border-b border-white/10', isCollapsed ? 'px-3' : 'px-6')}>
        <div className={cn('flex items-center gap-3 min-w-0', isCollapsed && 'w-full justify-center')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sidebar-primary to-teal-400 flex items-center justify-center shadow-sm">
            <Cog className="w-6 h-6 text-white" />
          </div>
	          {!isCollapsed && (
	            <div className="min-w-0">
	              <h1 className="font-bold text-lg leading-tight truncate text-white">VDT India</h1>
	              <p className="text-xs text-white/70 truncate">Service Management</p>
	            </div>
	          )}
        </div>

        <div className={cn('ml-auto flex items-center gap-1', isCollapsed && 'absolute right-2')}>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setIsCollapsed((v) => !v)}
            className="hidden lg:inline-flex hover:bg-white/10"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            className="lg:hidden hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Quick Nav Search */}
      {!isCollapsed && (
        <div className="relative px-4 py-3">
	          <div className="relative">
	            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
	            <input
	              value={navQuery}
	              onChange={(e) => setNavQuery(e.target.value)}
	              placeholder="Search navigation…"
	              className="w-full h-10 rounded-2xl border border-white/12 bg-white/10 supports-[backdrop-filter]:bg-white/6 supports-[backdrop-filter]:backdrop-blur-xl px-10 text-sm text-white placeholder:text-white/50 outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring/50"
	            />
	          </div>
	        </div>
	      )}

      {/* Navigation */}
      <nav className={cn('relative flex-1 overflow-y-auto py-4', isCollapsed ? 'px-2' : 'px-3')}>
        {filteredSections.map((section) => (
	          <div key={section.title} className="mb-6">
	            {!isCollapsed && (
	              <h3 className="px-3 text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">
	                {section.title}
	              </h3>
	            )}
            <ul className={cn('space-y-1', isCollapsed && 'flex flex-col items-stretch')}>
              {section.items.map((item) => {
                const isActive =
                  location.pathname === item.href || location.pathname.startsWith(item.href + '/');

                const link = (
                  <NavLink
                    to={item.href}
                    onClick={onClose}
                    className={cn(
                      'group relative flex items-center gap-3 rounded-xl text-sm font-medium transition-all',
                      isCollapsed ? 'px-3 py-3 justify-center' : 'px-3 py-2.5',
	                      isActive
	                        ? 'border border-white/18 bg-white/12 supports-[backdrop-filter]:bg-white/8 supports-[backdrop-filter]:backdrop-blur-xl text-white shadow-sm ring-1 ring-white/10 before:absolute before:left-1 before:top-1 before:bottom-1 before:w-1 before:rounded-full before:bg-gradient-to-b before:from-sidebar-primary before:to-teal-400 after:absolute after:inset-0 after:rounded-xl after:bg-gradient-to-r after:from-sidebar-primary/12 after:to-transparent after:opacity-100'
	                        : 'text-white/90 hover:bg-white/10 hover:text-white hover:ring-1 hover:ring-white/10'
	                    )}
	                  >
                    <item.icon
                      className={cn(
                        'w-5 h-5 flex-shrink-0',
	                        isActive
	                          ? 'text-white drop-shadow-sm'
	                          : 'text-white/70 group-hover:text-white'
	                      )}
	                    />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <Badge className="bg-red-500 text-white text-xs px-1.5 py-0">{item.badge}</Badge>
                        )}
                        {isActive && <ChevronRight className="w-4 h-4 text-white/80" />}
                      </>
                    )}
                  </NavLink>
                );

                return (
                  <li key={item.href}>
                    {isCollapsed ? (
                      <Tooltip>
                        <TooltipTrigger asChild>{link}</TooltipTrigger>
                        <TooltipContent side="right" sideOffset={10}>
                          {item.label}
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      link
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Section */}
      {user && (
        <div className="border-t border-white/10 p-4">
          <div className={cn('flex items-center gap-3', isCollapsed ? 'justify-center' : 'mb-3')}>
            <Avatar className="w-10 h-10 bg-sidebar-primary">
              <AvatarFallback className="bg-sidebar-primary text-white font-semibold">
                {user.name.split(' ').map((n) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
	            {!isCollapsed && (
	              <div className="flex-1 min-w-0">
	                <p className="text-sm font-medium text-white truncate">{user.name}</p>
	                <Badge className={cn('text-xs mt-0.5', getRoleBadgeColor(user.role))}>
	                  {getRoleLabel(user.role)}
	                </Badge>
	              </div>
	            )}
          </div>

          {isCollapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={logout} className="w-full mt-3 hover:bg-white/10">
                  <LogOut className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={10}>
                Sign Out
              </TooltipContent>
            </Tooltip>
          ) : (
	            <Button
	              variant="ghost"
	              size="sm"
	              onClick={logout}
	              className="w-full justify-start text-white/80 hover:text-white hover:bg-white/10"
	            >
	              <LogOut className="w-4 h-4 mr-2" />
	              Sign Out
	            </Button>
          )}
        </div>
      )}
    </aside>
  );
}
