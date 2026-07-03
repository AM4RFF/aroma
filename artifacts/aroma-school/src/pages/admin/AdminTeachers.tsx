import React from 'react';
import { 
  useListTeachers, 
  useGetMe, 
  useCreateTeacher, 
  useUpdateTeacher, 
  useDeleteTeacher,
  getListTeachersQueryKey
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Plus, MoreHorizontal, Pencil, Trash2, Loader2, ShieldAlert } from 'lucide-react';

const teacherSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6).optional().or(z.literal('')),
  name: z.string().min(2),
  subject: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  bio: z.string().optional(),
  qualification: z.string().optional(),
  role: z.enum(['head', 'teacher']).default('teacher'),
});

type TeacherFormValues = z.infer<typeof teacherSchema>;

export default function AdminTeachers() {
  const { data: user } = useGetMe();
  const { data: teachers, isLoading } = useListTeachers();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const createTeacher = useCreateTeacher();
  const updateTeacher = useUpdateTeacher();
  const deleteTeacher = useDeleteTeacher();

  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [editingTeacher, setEditingTeacher] = React.useState<any>(null);

  const form = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      username: '',
      password: '',
      name: '',
      subject: '',
      email: '',
      phone: '',
      bio: '',
      qualification: '',
      role: 'teacher',
    }
  });

  const onSubmit = (data: TeacherFormValues) => {
    if (editingTeacher) {
      const updateData = { ...data };
      if (!updateData.password) delete updateData.password;
      
      updateTeacher.mutate({ id: editingTeacher.id, data: updateData }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTeachersQueryKey() });
          toast({ title: 'Teacher updated successfully' });
          setEditingTeacher(null);
          form.reset();
        },
        onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
      });
    } else {
      if (!data.password) {
        form.setError('password', { message: 'Password is required for new accounts' });
        return;
      }
      createTeacher.mutate({ data: data as any }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTeachersQueryKey() });
          toast({ title: 'Teacher created successfully' });
          setIsAddOpen(false);
          form.reset();
        },
        onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
      });
    }
  };

  const handleDelete = (id: number) => {
    deleteTeacher.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListTeachersQueryKey() });
        toast({ title: 'Teacher deleted' });
      },
      onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
    });
  };

  const openEdit = (teacher: any) => {
    setEditingTeacher(teacher);
    form.reset({
      username: teacher.username,
      password: '',
      name: teacher.name,
      subject: teacher.subject || '',
      email: teacher.email || '',
      phone: teacher.phone || '',
      bio: teacher.bio || '',
      qualification: teacher.qualification || '',
      role: teacher.role,
    });
  };

  if (isLoading) {
    return <div className="flex-1 flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const isHead = user?.role === 'head';

  return (
    <div className="p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Teachers</h1>
          <p className="text-muted-foreground mt-1">Manage faculty accounts and profiles.</p>
        </div>
        
        {isHead && (
          <Dialog open={isAddOpen} onOpenChange={(open) => {
            setIsAddOpen(open);
            if (!open) {
              form.reset();
              setEditingTeacher(null);
            }
          }}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-white">
                <Plus className="mr-2 h-4 w-4" /> Add Teacher
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem><FormLabel>Full Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="username" render={({ field }) => (
                      <FormItem><FormLabel>Username *</FormLabel><FormControl><Input {...field} disabled={!!editingTeacher} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="password" render={({ field }) => (
                      <FormItem><FormLabel>{editingTeacher ? 'New Password (leave blank to keep current)' : 'Password *'}</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="role" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="teacher">Teacher</SelectItem>
                            <SelectItem value="head">Head (Admin)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="subject" render={({ field }) => (
                      <FormItem><FormLabel>Subject</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="qualification" render={({ field }) => (
                      <FormItem><FormLabel>Qualification</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                      <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>

                  <FormField control={form.control} name="bio" render={({ field }) => (
                    <FormItem><FormLabel>Bio</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                  )} />

                  <div className="flex justify-end pt-4">
                    <Button type="submit" disabled={createTeacher.isPending || updateTeacher.isPending}>
                      {(createTeacher.isPending || updateTeacher.isPending) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {editingTeacher ? 'Update Teacher' : 'Create Teacher'}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Card className="border-none shadow-md">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Contact</TableHead>
                {isHead && <TableHead className="w-[80px]"></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {teachers?.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell className="font-medium">{teacher.name}</TableCell>
                  <TableCell>{teacher.username}</TableCell>
                  <TableCell>
                    {teacher.role === 'head' ? (
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-amber-100 text-amber-800"><ShieldAlert className="w-3 h-3 mr-1" /> Admin</span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">Teacher</span>
                    )}
                  </TableCell>
                  <TableCell>{teacher.subject || '-'}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {teacher.email && <div>{teacher.email}</div>}
                      {teacher.phone && <div className="text-muted-foreground">{teacher.phone}</div>}
                      {!teacher.email && !teacher.phone && '-'}
                    </div>
                  </TableCell>
                  {isHead && (
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0"><span className="sr-only">Open menu</span><MoreHorizontal className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => {
                            openEdit(teacher);
                            setIsAddOpen(true);
                          }}>
                            <Pencil className="mr-2 h-4 w-4" /> Edit
                          </DropdownMenuItem>
                          {user?.id !== teacher.id && (
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                                  <Trash2 className="mr-2 h-4 w-4" /> Delete
                                </DropdownMenuItem>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                  <AlertDialogDescription>This will permanently delete the teacher account for {teacher.name}.</AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => handleDelete(teacher.id)}>
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))}
              {teachers?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={isHead ? 6 : 5} className="h-24 text-center">No teachers found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
