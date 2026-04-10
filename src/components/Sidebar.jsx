import { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, Wrench, ClipboardList, FileText, Image, FileSpreadsheet, Calendar, Clock, Bell, Search, Settings, LogOut, ChevronRight, X, Layers, PanelLeftClose, PanelLeftOpen, } from 'lucide-react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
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
  const [isDesktop, setIsDesktop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const saved = window.localStorage.getItem(COLLAPSE_STORAGE_KEY);
    setIsCollapsed(saved === 'true');
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener?.('change', update);
    // Safari fallback
    mediaQuery.addListener?.(update);
    return () => {
      mediaQuery.removeEventListener?.('change', update);
      mediaQuery.removeListener?.(update);
    };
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

  const getNavIconGradient = (href) => {
    if (href.startsWith('/dashboard')) return 'from-blue-500 to-cyan-400';
    if (href.startsWith('/clients')) return 'from-violet-500 to-purple-400';
    if (href.startsWith('/technicians')) return 'from-amber-500 to-orange-400';
    if (href.startsWith('/jobs')) return 'from-sky-500 to-blue-400';
    if (href.startsWith('/reports')) return 'from-emerald-500 to-teal-400';
    if (href.startsWith('/gallery')) return 'from-pink-500 to-rose-400';
    if (href.startsWith('/quotations')) return 'from-indigo-500 to-blue-400';
    if (href.startsWith('/amc')) return 'from-teal-500 to-cyan-400';
    if (href.startsWith('/attendance')) return 'from-orange-500 to-amber-400';
    if (href.startsWith('/notifications')) return 'from-red-500 to-pink-400';
    if (href.startsWith('/settings')) return 'from-slate-500 to-gray-400';
    return 'from-slate-500 to-gray-400';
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
    <motion.aside
      className={cn(
        'fixed lg:static inset-y-0 left-0 z-50 flex flex-col text-foreground sidebar-motion',
        'relative overflow-hidden',
        'glass-sidebar',
        'bg-[rgb(var(--glass-surface-rgb)/0.40)] supports-[backdrop-filter]:bg-[rgb(var(--glass-surface-rgb)/0.22)] supports-[backdrop-filter]:backdrop-blur-3xl supports-[backdrop-filter]:backdrop-saturate-200',
        'border-r border-white/15 lg:border lg:border-white/15 lg:rounded-[32px]',
        'shadow-[0_18px_70px_rgb(0,0,0,0.22)] lg:shadow-[0_28px_90px_rgb(0,0,0,0.28)]',
        'before:absolute before:inset-0 before:pointer-events-none before:bg-[radial-gradient(ellipse_90%_70%_at_10%_0%,hsl(var(--primary)/0.18),transparent_52%),radial-gradient(ellipse_70%_60%_at_95%_0%,hsl(var(--sidebar-background)/0.10),transparent_46%)]',
        'after:absolute after:inset-0 after:pointer-events-none after:bg-gradient-to-b after:from-white/6 after:via-transparent after:to-transparent',
        isCollapsed ? 'w-20' : 'w-72',
        'lg:translate-x-0'
      )}
      initial={false}
      animate={{
        x: isDesktop ? '0%' : (isOpen ? '0%' : '-100%'),
      }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-overlay bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_90%_10%,rgba(14,165,233,0.14),transparent_35%)]" />
      {/* Logo Section */}
      <div className={cn('relative h-16 flex items-center', isCollapsed ? 'px-3 justify-center' : 'px-5')}>
        <div className={cn('flex items-center gap-3 min-w-0', isCollapsed && 'w-full justify-center')}>
          <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center", "bg-gradient-to-br from-sidebar-primary to-teal-400", "shadow-[0_0_16px_hsl(205,80%,70%,0.40)]", "ring-1 ring-white/20")}>
            <Layers className="w-6 h-6 text-white drop-shadow-sm" />
          </div>
	          {!isCollapsed && (
	            <div className="min-w-0">
	              <h1 className="font-bold text-lg leading-tight truncate text-foreground">VDT India</h1>
	              <p className="text-xs text-muted-foreground truncate">Service Management</p>
	            </div>
	          )}
        </div>

        <div className={cn('ml-auto flex items-center gap-1', isCollapsed && 'absolute right-2')}>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setIsCollapsed((v) => !v)}
            className="hidden lg:inline-flex glass-button rounded-xl hover:bg-white/10"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            className="lg:hidden glass-button rounded-xl hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Quick Nav Search */}
      {!isCollapsed && (
        <div className="relative px-4 pb-3">
          <div className="glass rounded-2xl px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={navQuery}
                onChange={(e) => setNavQuery(e.target.value)}
                placeholder="Search…"
                className="glass-input w-full h-10 rounded-2xl px-10 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>
          </div>
        </div>
	      )}

      {/* Navigation */}
      <nav className={cn('relative flex-1 overflow-y-auto', isCollapsed ? 'px-2 py-3' : 'px-3 pb-3')}>
        <LayoutGroup id="sidebar-nav">
          {filteredSections.map((section) => (
	          <div key={section.title} className="mb-3">
	            {!isCollapsed && (
	              <div className="px-3 py-2 flex items-center justify-between">
	                <h3 className="text-[11px] font-semibold text-muted-foreground/80 uppercase tracking-widest">
	                  {section.title}
	                </h3>
	                <div className="h-px flex-1 ml-3 bg-gradient-to-r from-foreground/12 via-foreground/8 to-transparent" />
	              </div>
	            )}
            <ul className={cn('space-y-1', isCollapsed && 'flex flex-col items-stretch')}>
              {section.items.map((item) => {
                const isActive =
                  location.pathname === item.href || location.pathname.startsWith(item.href + '/');

                const link = (
                  <NavLink
                    to={item.href}
                    onClick={onClose}
                    data-active={isActive ? "true" : "false"}
                    className={cn(
                      'nav-bubbles group relative flex items-center gap-3 text-sm font-medium transition-all',
                      'supports-[backdrop-filter]:backdrop-blur-sm',
                      '[&>*]:relative [&>*]:z-10',
                      'motion-reduce:transition-none',
                      isCollapsed ? 'px-2 py-2.5 justify-center rounded-2xl' : 'px-3 py-2.5 rounded-2xl',
	                      isActive
	                        ? 'text-foreground'
	                        : 'text-foreground/70 hover:bg-[rgb(var(--glass-surface-rgb)/0.16)] hover:text-foreground transition-all duration-150'
	                    )}
	                  >
                    {!isCollapsed && isActive && (<motion.div layoutId="sidebar-active-pill" className={cn("absolute inset-0 rounded-2xl", "bg-[rgb(var(--glass-surface-rgb)/0.30)] border border-white/22", "shadow-[0_10px_34px_rgb(0,0,0,0.26),inset_0_1px_0_rgb(255,255,255,0.22)]", "supports-[backdrop-filter]:backdrop-blur-xl")} transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.52, ease: [0.16, 1, 0.3, 1] }}>
                      <span className="absolute left-2 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-sidebar-primary to-teal-400 shadow-[0_0_10px_hsl(205,80%,70%,0.70)]" />
                    </motion.div>)}
                    {isCollapsed ? (
                      <div
                        className={cn(
                          'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                          'bg-gradient-to-br',
                          getNavIconGradient(item.href),
                          'shadow-[0_4px_14px_rgb(0,0,0,0.20),inset_0_1px_0_rgb(255,255,255,0.25)]',
                          'ring-1 ring-white/20'
                        )}
                      >
                        <item.icon
                          className={cn(
                            'w-5 h-5 text-white',
                            isActive && 'drop-shadow-[0_0_6px_rgb(255,255,255,0.60)]'
                          )}
                        />
                      </div>
                    ) : (
                      <div
                        className={cn(
                          'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                          'glass-button',
                          'bg-white/6 border-white/10 shadow-[0_6px_18px_rgb(0,0,0,0.20),inset_0_1px_0_rgb(255,255,255,0.20)]',
                          isActive && 'bg-white/10 border-white/18'
                        )}
                      >
                        <item.icon
                          className={cn(
                            'w-5 h-5',
                            isActive
                              ? 'text-foreground drop-shadow-[0_0_6px_rgb(255,255,255,0.45)]'
                              : 'text-foreground/70 group-hover:text-foreground'
                          )}
                        />
                      </div>
                    )}
                    {!isCollapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <Badge className="bg-red-500/90 text-white text-xs px-1.5 py-0 backdrop-blur-sm ring-2 ring-white/20 border-0 shadow-none">
                            {item.badge}
                          </Badge>
                        )}
                        {isActive && <ChevronRight className="w-4 h-4 text-foreground/60" />}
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

            {!isCollapsed && (
              <div className="px-3 py-3">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
              </div>
            )}
          </div>
        ))}
        </LayoutGroup>
      </nav>

      {/* User Section */}
      {user && (
        <div className="relative px-3 pb-3">
          <div className="px-3 pt-1">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-foreground/12 to-transparent" />
          </div>

          <div className={cn("relative m-3 p-3 rounded-3xl bg-white/8 border border-white/12 supports-[backdrop-filter]:backdrop-blur-sm", isCollapsed && "p-2")}>
            <div className={cn('flex items-center gap-3', isCollapsed ? 'justify-center' : 'mb-3')}>
              <Avatar className="w-10 h-10 bg-sidebar-primary">
                <AvatarFallback className="bg-sidebar-primary text-white font-semibold">
                  {user.name.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                  <Badge className={cn('text-xs mt-0.5', getRoleBadgeColor(user.role))}>
                    {getRoleLabel(user.role)}
                  </Badge>
                </div>
              )}
            </div>

            {isCollapsed ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={logout} className="glass-button rounded-xl w-full hover:bg-white/10">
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
                className="glass-button rounded-xl w-full justify-start text-foreground/70 hover:text-foreground hover:bg-[rgb(var(--glass-surface-rgb)/0.16)]"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            )}
          </div>
        </div>
      )}
    </motion.aside>
  );
}
