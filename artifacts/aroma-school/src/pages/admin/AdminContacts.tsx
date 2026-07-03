import React from 'react';
import { 
  useListContacts, 
  useUpdateContact, 
  useDeleteContact,
  getListContactsQueryKey
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Mail, MailOpen, Trash2, Reply } from 'lucide-react';

export default function AdminContacts() {
  const { data: contacts, isLoading } = useListContacts();
  const updateContact = useUpdateContact();
  const deleteContact = useDeleteContact();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [selectedMessage, setSelectedMessage] = React.useState<any>(null);

  const sortedContacts = React.useMemo(() => {
    if (!contacts) return [];
    return [...contacts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [contacts]);

  const handleToggleRead = (id: number, currentReadStatus: boolean) => {
    updateContact.mutate({ id, data: { isRead: !currentReadStatus } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListContactsQueryKey() });
      }
    });
  };

  const handleOpenMessage = (msg: any) => {
    setSelectedMessage(msg);
    if (!msg.isRead) {
      handleToggleRead(msg.id, false);
    }
  };

  const handleDelete = (id: number) => {
    deleteContact.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListContactsQueryKey() });
        toast({ title: 'Message deleted' });
        setSelectedMessage(null);
      },
      onError: () => toast({ title: 'Delete failed', variant: 'destructive' })
    });
  };

  if (isLoading) {
    return <div className="flex-1 flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-primary">Contact Messages</h1>
          <p className="text-muted-foreground mt-1">Manage inquiries from the website.</p>
        </div>
      </div>

      <div className="flex-1 min-h-0 bg-white rounded-xl shadow-md border border-border overflow-hidden flex flex-col">
        {sortedContacts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-muted-foreground">
            <MailOpen className="h-16 w-16 mb-4 opacity-20" />
            <p>Inbox is empty</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <div className="divide-y divide-border">
              {sortedContacts.map((contact) => (
                <div 
                  key={contact.id} 
                  onClick={() => handleOpenMessage(contact)}
                  className={`p-4 md:px-6 flex items-start gap-4 cursor-pointer transition-colors hover:bg-muted/50 ${!contact.isRead ? 'bg-primary/5' : ''}`}
                >
                  <div className="mt-1">
                    {!contact.isRead ? (
                      <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                    ) : (
                      <div className="h-2 w-2 mt-2" /> // spacer
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`text-base truncate pr-4 ${!contact.isRead ? 'font-bold text-foreground' : 'font-medium text-foreground/80'}`}>
                        {contact.name}
                      </h4>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className={`text-sm truncate mb-1 ${!contact.isRead ? 'font-semibold text-foreground' : 'text-foreground/80'}`}>
                      {contact.subject}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {contact.message}
                    </p>
                  </div>
                  
                  <div className="hidden sm:block text-xs text-muted-foreground self-center shrink-0">
                    {contact.email}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Message Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={(open) => !open && setSelectedMessage(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center justify-between pr-8">
              <DialogTitle className="text-xl">{selectedMessage?.subject}</DialogTitle>
            </div>
          </DialogHeader>
          
          {selectedMessage && (
            <div className="mt-4">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {selectedMessage.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-sm leading-tight">{selectedMessage.name}</p>
                    <p className="text-xs text-muted-foreground">
                      <a href={`mailto:${selectedMessage.email}`} className="hover:text-primary">{selectedMessage.email}</a>
                      {selectedMessage.phone && <span> • <a href={`tel:${selectedMessage.phone}`} className="hover:text-primary">{selectedMessage.phone}</a></span>}
                    </p>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {new Date(selectedMessage.createdAt).toLocaleString()}
                </div>
              </div>
              
              <div className="py-6 min-h-[200px]">
                <p className="text-sm whitespace-pre-wrap leading-relaxed text-foreground/90">
                  {selectedMessage.message}
                </p>
              </div>
              
              <div className="pt-4 border-t border-border flex justify-between items-center bg-muted/20 -mx-6 px-6 -mb-6 pb-6">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleToggleRead(selectedMessage.id, selectedMessage.isRead)}>
                    {selectedMessage.isRead ? <Mail className="h-4 w-4 mr-2" /> : <MailOpen className="h-4 w-4 mr-2" />}
                    Mark as {selectedMessage.isRead ? 'Unread' : 'Read'}
                  </Button>
                  <Button size="sm" className="bg-primary text-white" asChild>
                    <a href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}>
                      <Reply className="h-4 w-4 mr-2" /> Reply
                    </a>
                  </Button>
                </div>
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-4 w-4 mr-2"/> Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Message?</AlertDialogTitle>
                      <AlertDialogDescription>This will permanently delete this message from the inbox.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={() => handleDelete(selectedMessage.id)}>Delete</AlertDialogAction>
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
