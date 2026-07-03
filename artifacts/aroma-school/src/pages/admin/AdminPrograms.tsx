import React from 'react';
import { 
  useListPrograms, 
  useCreateProgram, 
  useUpdateProgram, 
  useDeleteProgram,
  getListProgramsQueryKey
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, Loader2, GripVertical } from 'lucide-react';

const programSchema = z.object({
  name: z.string().min(2, "Name is required"),
  description: z.string().optional(),
  level: z.string().min(2, "Level is required"),
  duration: z.string().optional(),
  subjects: z.string().optional(),
  icon: z.string().optional(),
  sortOrder: z.coerce.number().int().default(0),
});

type ProgramFormValues = z.infer<typeof programSchema>;

export default function AdminPrograms() {
  const { data: programs, isLoading } = useListPrograms();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const createProgram = useCreateProgram();
  const updateProgram = useUpdateProgram();
  const deleteProgram = useDeleteProgram();

  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [editingProgram, setEditingProgram] = React.useState<any>(null);

  const form = useForm<ProgramFormValues>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      name: '',
      description: '',
      level: '',
      duration: '',
      subjects: '',
      icon: '',
      sortOrder: 0,
    }
  });

  const onSubmit = (data: ProgramFormValues) => {
    if (editingProgram) {
      updateProgram.mutate({ id: editingProgram.id, data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProgramsQueryKey() });
          toast({ title: 'Program updated successfully' });
          setEditingProgram(null);
          setIsAddOpen(false);
        },
        onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
      });
    } else {
      createProgram.mutate({ data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProgramsQueryKey() });
          toast({ title: 'Program created successfully' });
          setIsAddOpen(false);
          form.reset();
        },
        onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
      });
    }
  };

  const handleDelete = (id: number) => {
    deleteProgram.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProgramsQueryKey() });
        toast({ title: 'Program deleted' });
      },
      onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
    });
  };

  const openEdit = (program: any) => {
    setEditingProgram(program);
    form.reset({
      name: program.name,
      description: program.description || '',
      level: program.level,
      duration: program.duration || '',
      subjects: program.subjects || '',
      icon: program.icon || '',
      sortOrder: program.sortOrder,
    });
    setIsAddOpen(true);
  };

  if (isLoading) {
    return <div className="flex-1 flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const sortedPrograms = programs ? [...programs].sort((a, b) => a.sortOrder - b.sortOrder) : [];

  return (
    <div className="p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Academic Programs</h1>
          <p className="text-muted-foreground mt-1">Manage the programs displayed on the website.</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={(open) => {
          setIsAddOpen(open);
          if (!open) {
            form.reset();
            setEditingProgram(null);
          }
        }}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white">
              <Plus className="mr-2 h-4 w-4" /> Add Program
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProgram ? 'Edit Program' : 'Add New Program'}</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Program Name *</FormLabel><FormControl><Input placeholder="e.g. Grade 11 Science" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="level" render={({ field }) => (
                    <FormItem><FormLabel>Level *</FormLabel><FormControl><Input placeholder="e.g. Secondary (+2)" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="duration" render={({ field }) => (
                    <FormItem><FormLabel>Duration</FormLabel><FormControl><Input placeholder="e.g. 2 Years" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="icon" render={({ field }) => (
                    <FormItem><FormLabel>Icon (Emoji)</FormLabel><FormControl><Input placeholder="e.g. 🔬" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="subjects" render={({ field }) => (
                  <FormItem><FormLabel>Key Subjects</FormLabel><FormControl><Input placeholder="Physics, Chemistry, Math..." {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="description" render={({ field }) => (
                  <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea className="h-24" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="sortOrder" render={({ field }) => (
                  <FormItem><FormLabel>Sort Order</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={createProgram.isPending || updateProgram.isPending}>
                    {(createProgram.isPending || updateProgram.isPending) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {editingProgram ? 'Update Program' : 'Create Program'}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {sortedPrograms.length === 0 ? (
          <Card className="border-dashed border-2 bg-transparent shadow-none">
            <CardContent className="p-12 text-center text-muted-foreground">
              No programs found. Add your first academic program.
            </CardContent>
          </Card>
        ) : (
          sortedPrograms.map((program) => (
            <Card key={program.id} className="border border-border shadow-sm group">
              <CardContent className="p-0 flex items-stretch">
                <div className="bg-muted/30 w-12 flex flex-col items-center justify-center border-r border-border/50 text-muted-foreground">
                  <GripVertical className="h-4 w-4 opacity-50" />
                  <span className="text-[10px] font-mono mt-1">{program.sortOrder}</span>
                </div>
                
                <div className="flex-1 p-5 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl shrink-0">
                      {program.icon || '📚'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-primary">{program.name}</h3>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary/20 text-secondary uppercase tracking-wider">{program.level}</span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 max-w-2xl">{program.description}</p>
                      
                      <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                        {program.duration && <div><span className="font-semibold text-foreground">Duration:</span> {program.duration}</div>}
                        {program.subjects && <div className="truncate"><span className="font-semibold text-foreground">Subjects:</span> {program.subjects}</div>}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 md:pl-4 shrink-0">
                    <Button variant="outline" size="sm" onClick={() => openEdit(program)}>
                      <Pencil className="h-4 w-4 mr-2" /> Edit
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive hover:text-destructive-foreground border-destructive/20">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Program?</AlertDialogTitle>
                          <AlertDialogDescription>Are you sure you want to delete {program.name}? This cannot be undone.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={() => handleDelete(program.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
