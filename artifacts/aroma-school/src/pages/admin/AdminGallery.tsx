import React from 'react';
import { 
  useListGallery, 
  useAddGalleryImage, 
  useDeleteGalleryImage,
  getListGalleryQueryKey
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';

const imageSchema = z.object({
  url: z.string().url("Must be a valid URL"),
  caption: z.string().optional(),
  category: z.string().optional(),
});

type ImageFormValues = z.infer<typeof imageSchema>;

export default function AdminGallery() {
  const { data: images, isLoading } = useListGallery();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const addImage = useAddGalleryImage();
  const deleteImage = useDeleteGalleryImage();

  const [isAddOpen, setIsAddOpen] = React.useState(false);

  const form = useForm<ImageFormValues>({
    resolver: zodResolver(imageSchema),
    defaultValues: {
      url: '',
      caption: '',
      category: '',
    }
  });

  const onSubmit = (data: ImageFormValues) => {
    addImage.mutate({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListGalleryQueryKey() });
        toast({ title: 'Image added successfully' });
        setIsAddOpen(false);
        form.reset();
      },
      onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
    });
  };

  const handleDelete = (id: number) => {
    deleteImage.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListGalleryQueryKey() });
        toast({ title: 'Image deleted' });
      },
      onError: (err: any) => toast({ title: 'Error', description: err.error, variant: 'destructive' })
    });
  };

  if (isLoading) {
    return <div className="flex-1 flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Gallery Management</h1>
          <p className="text-muted-foreground mt-1">Add and remove images from the public gallery.</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={(open) => {
          setIsAddOpen(open);
          if (!open) form.reset();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white">
              <Plus className="mr-2 h-4 w-4" /> Add Image
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Gallery Image</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <FormField control={form.control} name="url" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URL *</FormLabel>
                    <FormControl><Input placeholder="https://..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="caption" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Caption</FormLabel>
                    <FormControl><Input placeholder="Students studying in library" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="category" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl><Input placeholder="e.g. Campus, Events, Sports" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={addImage.isPending}>
                    {addImage.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Upload Image
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {images?.length === 0 ? (
        <Card className="border-dashed border-2 bg-transparent shadow-none">
          <CardContent className="p-12 text-center text-muted-foreground flex flex-col items-center justify-center">
            <ImageIcon className="h-12 w-12 mb-4 opacity-20" />
            <p>No images in gallery yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {images?.map((img) => (
            <div key={img.id} className="group relative aspect-square rounded-lg overflow-hidden bg-muted border shadow-sm">
              <img src={img.url} alt={img.caption || ''} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                <div className="flex justify-end">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="icon" className="h-8 w-8 rounded-full shadow-lg">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Image?</AlertDialogTitle>
                        <AlertDialogDescription>This will remove the image from the public gallery forever.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={() => handleDelete(img.id)}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
                <div className="text-white text-xs">
                  {img.category && <div className="font-bold text-secondary uppercase mb-1">{img.category}</div>}
                  {img.caption && <div className="line-clamp-2 leading-tight">{img.caption}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
