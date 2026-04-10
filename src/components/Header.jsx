import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, Search, Bell, User, Settings, LogOut, ChevronDown, Sun, Moon, } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, } from '@/components/ui/dropdown-menu';
import { useTheme } from 'next-themes';
const pageTitles = {
    '/dashboard': 'Dashboard',
    '/technicians': 'Technicians',
    '/clients': 'Clients',
    '/jobs': 'Jobs & Work Orders',
    '/jobs/create': 'Create Job',
    '/reports': 'Service Reports',
    '/gallery': 'Image Gallery',
    '/quotations': 'Quotations',
    '/amc': 'AMC Contracts',
    '/attendance': 'Attendance',
    '/notifications': 'Notifications',
    '/settings/users': 'User Management',
    '/search': 'Search Results',
    '/audit-log': 'Audit Log',
};
export default function Header({ onMenuClick }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const { theme, setTheme } = useTheme();
    const pageTitle = pageTitles[location.pathname] || 'VDT India';
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
        }
    };
    return (<header className="h-16 glass-bar supports-[backdrop-filter]:backdrop-saturate-200 flex items-center px-4 lg:px-6 sticky top-0 z-30">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onMenuClick} className="lg:hidden">
          <Menu className="w-5 h-5"/>
        </Button>
        <h1 className="hidden sm:block text-xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          {pageTitle}
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
            <Input type="search" placeholder="Search jobs, clients, technicians..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-72 pl-10 pr-4"/>
          </div>
        </form>

        {/* Theme Toggle */}
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme" className="glass-button rounded-xl relative">
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/>
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"/>
        </Button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="glass-button rounded-xl relative">
              <Bell className="w-5 h-5 text-muted-foreground"/>
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500/90 text-white text-xs backdrop-blur-sm ring-2 ring-white/30 border-0 shadow-none">
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="px-4 py-3 border-b border-border">
              <h4 className="font-semibold text-sm">Notifications</h4>
            </div>
            <div className="max-h-72 overflow-y-auto">
              <div className="px-4 py-3 glass-table-row cursor-pointer">
                <p className="text-sm font-medium text-foreground">Job Assigned</p>
                <p className="text-xs text-muted-foreground mt-1">JOB-2026-047 assigned to Rajan Mehta</p>
                <p className="text-xs text-muted-foreground/70 mt-1">10 minutes ago</p>
              </div>
              <div className="px-4 py-3 glass-table-row cursor-pointer">
                <p className="text-sm font-medium text-foreground">Service Report Submitted</p>
                <p className="text-xs text-muted-foreground mt-1">RPT-2026-023 pending approval</p>
                <p className="text-xs text-muted-foreground/70 mt-1">2 hours ago</p>
              </div>
              <div className="px-4 py-3 glass-table-row cursor-pointer">
                <p className="text-sm font-medium text-foreground">AMC Expiring Soon</p>
                <p className="text-xs text-muted-foreground mt-1">Metro Dyeing Works AMC expires in 20 days</p>
                <p className="text-xs text-muted-foreground/70 mt-1">1 day ago</p>
              </div>
            </div>
            <div className="px-4 py-2 border-t border-border">
              <Button variant="ghost" size="sm" className="w-full text-teal-600">
                View All Notifications
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="glass-button rounded-2xl px-2 py-1 flex items-center gap-2">
              <Avatar className="w-8 h-8 bg-teal-500">
                <AvatarFallback className="bg-teal-500 text-white text-sm font-semibold">
                  {user?.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:block text-sm font-medium text-foreground/80">
                {user?.name}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground"/>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-3 py-2 border-b border-border">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <DropdownMenuItem onClick={() => navigate('/settings/users')}>
              <User className="w-4 h-4 mr-2"/>
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('/settings/users')}>
              <Settings className="w-4 h-4 mr-2"/>
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-red-600">
              <LogOut className="w-4 h-4 mr-2"/>
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>);
}
