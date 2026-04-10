import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, } from '@/components/ui/dialog';
import { Bell, Edit, Save, Server, TestTube, } from 'lucide-react';
import { mockNotificationTriggers } from '@/data/mockData';
import { toast } from 'sonner';
export default function NotificationsPage() {
    const [triggers, setTriggers] = useState(mockNotificationTriggers);
    const [editingTemplate, setEditingTemplate] = useState(null);
    const [smtpSettings, setSmtpSettings] = useState({
        host: 'smtp.gmail.com',
        port: '587',
        username: 'notifications@vdtindia.com',
        password: '',
        fromName: 'VDT India',
        fromEmail: 'notifications@vdtindia.com',
    });
    const toggleTrigger = (id) => {
        setTriggers(triggers.map(t => t.id === id ? { ...t, enabled: !t.enabled } : t));
    };
    const saveTemplate = () => {
        if (editingTemplate) {
            setTriggers(triggers.map(t => t.id === editingTemplate.id ? editingTemplate : t));
            setEditingTemplate(null);
            toast.success('Template saved successfully');
        }
    };
    const testConnection = () => {
        toast.success('SMTP connection test successful');
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Email Notifications</h1>
      </div>

      {/* Notification Triggers */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="w-5 h-5"/>
            Notification Triggers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {triggers.map((trigger) => (<div key={trigger.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium">{trigger.event}</h3>
                    <Switch checked={trigger.enabled} onCheckedChange={() => toggleTrigger(trigger.id)}/>
                  </div>
                  <div className="flex gap-4 mt-2 text-sm text-gray-500">
                    {trigger.notifyClient && (<Badge variant="secondary" className="text-xs">Client</Badge>)}
                    {trigger.notifyTechnician && (<Badge variant="secondary" className="text-xs">Technician</Badge>)}
                    {trigger.notifyAdmin && (<Badge variant="secondary" className="text-xs">Admin</Badge>)}
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => setEditingTemplate(trigger)}>
                  <Edit className="w-4 h-4 mr-1"/>
                  Edit Template
                </Button>
              </div>))}
          </div>
        </CardContent>
      </Card>

      {/* SMTP Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Server className="w-5 h-5"/>
            SMTP Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>SMTP Host</Label>
              <Input value={smtpSettings.host} onChange={(e) => setSmtpSettings({ ...smtpSettings, host: e.target.value })}/>
            </div>
            <div className="space-y-2">
              <Label>SMTP Port</Label>
              <Input value={smtpSettings.port} onChange={(e) => setSmtpSettings({ ...smtpSettings, port: e.target.value })}/>
            </div>
            <div className="space-y-2">
              <Label>Username</Label>
              <Input value={smtpSettings.username} onChange={(e) => setSmtpSettings({ ...smtpSettings, username: e.target.value })}/>
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <Input type="password" value={smtpSettings.password} onChange={(e) => setSmtpSettings({ ...smtpSettings, password: e.target.value })} placeholder="••••••••"/>
            </div>
            <div className="space-y-2">
              <Label>From Name</Label>
              <Input value={smtpSettings.fromName} onChange={(e) => setSmtpSettings({ ...smtpSettings, fromName: e.target.value })}/>
            </div>
            <div className="space-y-2">
              <Label>From Email</Label>
              <Input value={smtpSettings.fromEmail} onChange={(e) => setSmtpSettings({ ...smtpSettings, fromEmail: e.target.value })}/>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button variant="outline" onClick={testConnection}>
              <TestTube className="w-4 h-4 mr-2"/>
              Test Connection
            </Button>
            <Button className="bg-teal-500 hover:bg-teal-600">
              <Save className="w-4 h-4 mr-2"/>
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Edit Template Dialog */}
      <Dialog open={!!editingTemplate} onOpenChange={() => setEditingTemplate(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Email Template</DialogTitle>
          </DialogHeader>
          {editingTemplate && (<div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Event</Label>
                <Input value={editingTemplate.event} disabled/>
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input value={editingTemplate.emailTemplate?.subject || ''} onChange={(e) => setEditingTemplate({
                ...editingTemplate,
                emailTemplate: {
                    ...editingTemplate.emailTemplate,
                    subject: e.target.value
                }
            })}/>
              </div>
              <div className="space-y-2">
                <Label>Body</Label>
                <Textarea value={editingTemplate.emailTemplate?.body || ''} onChange={(e) => setEditingTemplate({
                ...editingTemplate,
                emailTemplate: {
                    ...editingTemplate.emailTemplate,
                    body: e.target.value
                }
            })} rows={10}/>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm font-medium text-gray-600 mb-2">Available Variables:</p>
                <div className="flex flex-wrap gap-2">
                  {['{{client_name}}', '{{job_id}}', '{{technician_name}}', '{{date}}', '{{site_address}}', '{{job_description}}'].map(variable => (<Badge key={variable} variant="secondary" className="text-xs cursor-pointer hover:bg-gray-200">
                      {variable}
                    </Badge>))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setEditingTemplate(null)}>
                  Cancel
                </Button>
                <Button className="bg-teal-500 hover:bg-teal-600" onClick={saveTemplate}>
                  <Save className="w-4 h-4 mr-2"/>
                  Save Template
                </Button>
              </div>
            </div>)}
        </DialogContent>
      </Dialog>
    </div>);
}
