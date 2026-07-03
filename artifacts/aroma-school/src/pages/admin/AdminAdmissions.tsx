import React from 'react';
import { 
  useListAdmissions, 
  useUpdateAdmission, 
  useDeleteAdmission,
  getListAdmissionsQueryKey
} from '@workspace/api-client-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { MoreHorizontal, Loader2, Filter, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

const ADMISSIONS_OPEN_KEY = "admissions_open";

function useAdmissionsOpen() {
  return useQuery({
    queryKey: ["settings", ADMISSIONS_OPEN_KEY],
    queryFn: async () => {
      const res = await fetch(`/api/settings/${ADMISSIONS_OPEN_KEY}`, { credentials: "include" });
      const json = await res.json();
      return json.value === "true";
    },
  });
}

function useSetAdmissionsOpen() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (open: boolean) => {
      const res = await fetch(`/api/settings/${ADMISSIONS_OPEN_KEY}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: String(open) }),
      });
      if (!res.ok) throw new Error("Failed to update setting");
      return res.json();
    },
    onSuccess: (_, open) => {
      queryClient.invalidateQueries({ queryKey: ["settings", ADMISSIONS_OPEN_KEY] });
      toast({ title: open ? "Admissions opened" : "Admissions closed", description: open ? "The public can now submit applications." : "Application form is now hidden from the public." });
    },
    onError: () => toast({ title: "Failed to update", variant: "destructive" }),
  });
}

export default function AdminAdmissions() {
  const { data: admissions, isLoading } = useListAdmissions();
  const { data: admissionsOpen, isLoading: settingLoading } = useAdmissionsOpen();
  const setAdmissionsOpen = useSetAdmissionsOpen();
  const updateAdmission = useUpdateAdmission();
  const deleteAdmission = useDeleteAdmission();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [selectedAdmission, setSelectedAdmission] = React.useState<any>(null);

  const filteredAdmissions = React.useMemo(() => {
    if (!admissions) return [];
    let result = [...admissions].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (statusFilter !== 'all') {
      result = result.filter(a => a.status === statusFilter);
    }
    return result;
  }, [admissions, statusFilter]);

  const handleUpdateStatus = (id: number, status: 'pending' | 'reviewed' | 'accepted' | 'rejected') => {
    updateAdmission.mutate({ id, data: { status } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAdmissionsQueryKey() });
        toast({ title: 'Status updated' });
      },
      onError: () => toast({ title: 'Update failed', variant: 'destructive' })
    });
  };

  const handleDelete = (id: number) => {
    deleteAdmission.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAdmissionsQueryKey() });
        toast({ title: 'Application deleted' });
        setSelectedAdmission(null);
      },
      onError: () => toast({ title: 'Delete failed', variant: 'destructive' })
    });
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const styles = {
      pending: 'bg-amber-100 text-amber-800',
      reviewed: 'bg-blue-100 text-blue-800',
      accepted: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  if (isLoading) {
    return <div className="flex-1 flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Admission Applications</h1>
          <p className="text-muted-foreground mt-1">Review and manage student applications.</p>
        </div>
        
        <div className="flex items-center gap-4 flex-wrap">
          {/* Admission On/Off Toggle */}
          <Card className="border-none shadow-sm px-4 py-3 flex items-center gap-3 bg-white">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-primary leading-tight">Admissions Portal</span>
              <span className={`text-xs font-medium ${admissionsOpen ? 'text-green-600' : 'text-red-500'}`}>
                {settingLoading ? 'Loading…' : admissionsOpen ? '● Open to public' : '● Closed'}
              </span>
            </div>
            <Switch
              id="admissions-toggle"
              checked={admissionsOpen ?? true}
              disabled={settingLoading || setAdmissionsOpen.isPending}
              onCheckedChange={(checked) => setAdmissionsOpen.mutate(checked)}
              className="data-[state=checked]:bg-green-500"
            />
          </Card>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px] bg-white">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Applications</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="reviewed">Reviewed</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Status Banner */}
      {!settingLoading && admissionsOpen === false && (
        <div className="mb-6 flex items-center gap-3 px-5 py-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
          <ToggleLeft className="h-5 w-5 shrink-0" />
          <p className="text-sm font-medium">
            Admissions are currently <strong>closed</strong>. The public application form is hidden. Toggle the switch above to reopen.
          </p>
        </div>
      )}
      {!settingLoading && admissionsOpen === true && (
        <div className="mb-6 flex items-center gap-3 px-5 py-4 rounded-xl bg-green-50 border border-green-200 text-green-700">
          <ToggleRight className="h-5 w-5 shrink-0" />
          <p className="text-sm font-medium">
            Admissions are <strong>open</strong>. The public can submit applications.
          </p>
        </div>
      )}

      <Card className="border-none shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Guardian</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAdmissions.map((admission) => (
                <TableRow key={admission.id} className="cursor-pointer hover:bg-muted/30" onClick={() => setSelectedAdmission(admission)}>
                  <TableCell className="text-muted-foreground">{new Date(admission.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="font-medium">{admission.studentName}</TableCell>
                  <TableCell>{admission.grade}</TableCell>
                  <TableCell>{admission.guardianName}</TableCell>
                  <TableCell><StatusBadge status={admission.status} /></TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleUpdateStatus(admission.id, 'pending')}>Mark Pending</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleUpdateStatus(admission.id, 'reviewed')}>Mark Reviewed</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleUpdateStatus(admission.id, 'accepted')}>Mark Accepted</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleUpdateStatus(admission.id, 'rejected')}>Mark Rejected</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Application?</AlertDialogTitle>
                              <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={() => handleDelete(admission.id)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredAdmissions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">No applications found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Details Dialog */}
      <Dialog open={!!selectedAdmission} onOpenChange={(open) => !open && setSelectedAdmission(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif text-primary">Application Details</DialogTitle>
          </DialogHeader>
          
          {selectedAdmission && (
            <div className="space-y-6 mt-4">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div>
                  <h3 className="text-xl font-bold">{selectedAdmission.studentName}</h3>
                  <p className="text-muted-foreground">Applying for: {selectedAdmission.grade}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <StatusBadge status={selectedAdmission.status} />
                  <span className="text-xs text-muted-foreground">Applied: {new Date(selectedAdmission.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div>
                  <span className="text-muted-foreground font-medium block">Guardian Name</span>
                  <span className="font-medium">{selectedAdmission.guardianName}</span>
                </div>
                <div>
                  <span className="text-muted-foreground font-medium block">Date of Birth</span>
                  <span className="font-medium">{selectedAdmission.dateOfBirth || 'Not provided'}</span>
                </div>
                <div>
                  <span className="text-muted-foreground font-medium block">Email</span>
                  <a href={`mailto:${selectedAdmission.email}`} className="text-primary hover:underline">{selectedAdmission.email}</a>
                </div>
                <div>
                  <span className="text-muted-foreground font-medium block">Phone</span>
                  <a href={`tel:${selectedAdmission.phone}`} className="text-primary hover:underline">{selectedAdmission.phone}</a>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground font-medium block">Address</span>
                  <span className="font-medium">{selectedAdmission.address || 'Not provided'}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground font-medium block">Previous School</span>
                  <span className="font-medium">{selectedAdmission.previousSchool || 'Not provided'}</span>
                </div>
              </div>

              {selectedAdmission.message && (
                <div className="pt-4 border-t border-border">
                  <span className="text-muted-foreground font-medium block mb-2">Additional Message</span>
                  <p className="bg-muted/30 p-4 rounded-md text-sm whitespace-pre-wrap leading-relaxed">{selectedAdmission.message}</p>
                </div>
              )}

              <div className="pt-6 border-t border-border flex items-center justify-between">
                <Select 
                  value={selectedAdmission.status} 
                  onValueChange={(val: any) => {
                    handleUpdateStatus(selectedAdmission.id, val);
                    setSelectedAdmission({...selectedAdmission, status: val});
                  }}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Update Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="accepted">Accepted</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm"><Trash2 className="w-4 h-4 mr-2"/> Delete</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Application?</AlertDialogTitle>
                      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={() => handleDelete(selectedAdmission.id)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
