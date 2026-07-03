import React from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

// Layouts
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AdminLayout } from '@/components/AdminLayout';
import { AdminGuard } from '@/components/AdminGuard';

// Pages
import Home from '@/pages/Home';
import About from '@/pages/About';
import Programs from '@/pages/Programs';
import Gallery from '@/pages/Gallery';
import Admissions from '@/pages/Admissions';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/not-found';

// Admin Pages
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminTeachers from '@/pages/admin/AdminTeachers';
import AdminAdmissions from '@/pages/admin/AdminAdmissions';
import AdminContacts from '@/pages/admin/AdminContacts';
import AdminGallery from '@/pages/admin/AdminGallery';
import AdminPrograms from '@/pages/admin/AdminPrograms';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin">
        <AdminLogin />
      </Route>
      <Route path="/admin/dashboard">
        <AdminGuard><AdminLayout><AdminDashboard /></AdminLayout></AdminGuard>
      </Route>
      <Route path="/admin/teachers">
        <AdminGuard><AdminLayout><AdminTeachers /></AdminLayout></AdminGuard>
      </Route>
      <Route path="/admin/admissions">
        <AdminGuard><AdminLayout><AdminAdmissions /></AdminLayout></AdminGuard>
      </Route>
      <Route path="/admin/contacts">
        <AdminGuard><AdminLayout><AdminContacts /></AdminLayout></AdminGuard>
      </Route>
      <Route path="/admin/gallery">
        <AdminGuard><AdminLayout><AdminGallery /></AdminLayout></AdminGuard>
      </Route>
      <Route path="/admin/programs">
        <AdminGuard><AdminLayout><AdminPrograms /></AdminLayout></AdminGuard>
      </Route>

      {/* Public Routes */}
      <Route path="/">
        <PublicLayout><Home /></PublicLayout>
      </Route>
      <Route path="/about">
        <PublicLayout><About /></PublicLayout>
      </Route>
      <Route path="/programs">
        <PublicLayout><Programs /></PublicLayout>
      </Route>
      <Route path="/gallery">
        <PublicLayout><Gallery /></PublicLayout>
      </Route>
      <Route path="/admissions">
        <PublicLayout><Admissions /></PublicLayout>
      </Route>
      <Route path="/contact">
        <PublicLayout><Contact /></PublicLayout>
      </Route>

      <Route>
        <PublicLayout><NotFound /></PublicLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
