import React from 'react';
import { Link, useLocation } from 'wouter';
import { useLogout, useGetMe } from '@workspace/api-client-react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  MessageSquare, 
  Image as ImageIcon, 
  FileText,
  LogOut,
  Menu,
  School
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const { data: user } = useGetMe();
  const logout = useLogout();
  const { toast } = useToast();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/admissions', label: 'Admissions', icon: FileText },
    { href: '/admin/programs', label: 'Programs', icon: GraduationCap },
    { href: '/admin/teachers', label: 'Teachers', icon: Users },
    { href: '/admin/contacts', label: 'Contacts', icon: MessageSquare },
    { href: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
  ];

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        toast({ title: 'Logged out successfully' });
        setLocation('/admin');
      }
    });
  };

  const NavLinks = () => (
    <div className="flex flex-col gap-2 p-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors ${
              isActive 
                ? 'bg-primary text-primary-foreground font-medium' 
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="flex h-screen bg-muted/20">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border shrink-0 h-full">
        <div className="h-16 flex items-center px-6 border-b border-border bg-primary text-primary-foreground">
          <Link href="/admin/dashboard" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <School className="h-5 w-5 text-secondary" />
            AROMA ADMIN
          </Link>
        </div>
        <ScrollArea className="flex-1">
          <NavLinks />
        </ScrollArea>
        <div className="p-4 border-t border-border mt-auto">
          <div className="flex items-center gap-3 mb-4 px-2">
            <Avatar className="h-10 w-10 border border-primary/10">
              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                {user?.name?.charAt(0) || 'A'}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold truncate">{user?.name}</span>
              <span className="text-xs text-muted-foreground capitalize">{user?.role}</span>
            </div>
          </div>
          <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-primary text-primary-foreground z-50 flex items-center justify-between px-4 border-b border-primary-foreground/10">
        <Link href="/admin/dashboard" className="flex items-center gap-2 font-bold text-lg">
          <School className="h-5 w-5 text-secondary" />
          AROMA
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(!isMobileOpen)} className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-white">
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm pt-16">
          <div className="bg-card h-full w-3/4 max-w-sm border-r shadow-xl flex flex-col">
            <ScrollArea className="flex-1">
              <NavLinks />
            </ScrollArea>
            <div className="p-4 border-t border-border">
              <Button variant="outline" className="w-full text-destructive" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col md:pt-0 pt-16">
        {children}
      </main>
    </div>
  );
}
