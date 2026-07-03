import React from 'react';
import { useGetDashboardStats } from '@workspace/api-client-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  GraduationCap, 
  MessageSquare, 
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2
} from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
  const { data: stats, isLoading } = useGetDashboardStats();

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      title: "Total Admissions",
      value: stats.totalAdmissions,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Pending Reviews",
      value: stats.pendingAdmissions,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      title: "Unread Messages",
      value: stats.unreadContacts,
      icon: MessageSquare,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      title: "Total Teachers",
      value: stats.totalTeachers,
      icon: Users,
      color: "text-green-600",
      bg: "bg-green-100",
    }
  ];

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back. Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/admissions">
            <Button variant="outline" className="bg-white">View Admissions</Button>
          </Link>
          <Link href="/admin/contacts">
            <Button className="bg-primary">Read Messages</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, i) => (
          <Card key={i} className="border-none shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`h-12 w-12 rounded-xl ${stat.bg} flex items-center justify-center shrink-0`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Admissions */}
        <Card className="border-none shadow-md">
          <CardHeader className="border-b bg-muted/20 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Applications</CardTitle>
              <Link href="/admin/admissions" className="text-sm text-primary hover:underline font-medium">View All</Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {stats.recentAdmissions.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No recent applications</div>
            ) : (
              <div className="divide-y">
                {stats.recentAdmissions.map((admission) => (
                  <div key={admission.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                    <div>
                      <p className="font-semibold text-sm">{admission.studentName}</p>
                      <p className="text-xs text-muted-foreground">Grade: {admission.grade}</p>
                    </div>
                    <div>
                      {admission.status === 'pending' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">Pending</span>}
                      {admission.status === 'reviewed' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Reviewed</span>}
                      {admission.status === 'accepted' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Accepted</span>}
                      {admission.status === 'rejected' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Rejected</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Messages */}
        <Card className="border-none shadow-md">
          <CardHeader className="border-b bg-muted/20 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Messages</CardTitle>
              <Link href="/admin/contacts" className="text-sm text-primary hover:underline font-medium">View All</Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {stats.recentContacts.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No recent messages</div>
            ) : (
              <div className="divide-y">
                {stats.recentContacts.map((contact) => (
                  <div key={contact.id} className="p-4 flex flex-col gap-1 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-sm flex items-center gap-2">
                        {!contact.isRead && <span className="h-2 w-2 rounded-full bg-primary" />}
                        {contact.name}
                      </p>
                      <span className="text-xs text-muted-foreground">{new Date(contact.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-foreground truncate">{contact.subject}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
