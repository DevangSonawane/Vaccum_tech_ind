import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { ArrowLeft, Building2, AlertCircle, CheckCircle, Upload, X, } from 'lucide-react';
import { mockClients, mockTechnicians } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
const jobTypes = [
    { value: 'repair', label: 'Repair' },
    { value: 'service', label: 'Service' },
    { value: 'installation', label: 'Installation' },
    { value: 'amc_visit', label: 'AMC Visit' },
    { value: 'inspection', label: 'Inspection' },
    { value: 'emergency', label: 'Emergency' },
];
const priorities = [
    { value: 'high', label: 'High', color: 'bg-red-500', borderColor: 'border-red-500' },
    { value: 'medium', label: 'Medium', color: 'bg-amber-500', borderColor: 'border-amber-500' },
    { value: 'low', label: 'Low', color: 'bg-emerald-500', borderColor: 'border-emerald-500' },
];
export default function CreateJob() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedClient, setSelectedClient] = useState('');
    const [selectedTechnician, setSelectedTechnician] = useState('');
    const [selectedPriority, setSelectedPriority] = useState('medium');
    const [selectedType, setSelectedType] = useState('');
    const [attachments, setAttachments] = useState([]);
    const handleFileUpload = (e) => {
        if (e.target.files) {
            setAttachments([...attachments, ...Array.from(e.target.files)]);
        }
    };
    const removeAttachment = (index) => {
        setAttachments(attachments.filter((_, i) => i !== index));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success('Job created successfully!');
        navigate('/jobs');
    };
    const selectedClientData = mockClients.find(c => c.id === selectedClient);
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => navigate('/jobs')}>
          <ArrowLeft className="w-4 h-4"/>
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">Create New Job</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Job Title / Short Description</Label>
                  <Input id="title" placeholder="Enter job title" required/>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="client">Client</Label>
                    <Select value={selectedClient} onValueChange={setSelectedClient} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select client"/>
                      </SelectTrigger>
                      <SelectContent>
                        {mockClients.map(client => (<SelectItem key={client.id} value={client.id}>
                            {client.companyName}
                          </SelectItem>))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="technician">Technician</Label>
                    <Select value={selectedTechnician} onValueChange={setSelectedTechnician}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select technician (optional)"/>
                      </SelectTrigger>
                      <SelectContent>
                        {mockTechnicians.map(tech => (<SelectItem key={tech.id} value={tech.id}>
                            {tech.name} ({tech.status.replace('_', ' ')})
                          </SelectItem>))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Job Type</Label>
                    <Select value={selectedType} onValueChange={setSelectedType} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select job type"/>
                      </SelectTrigger>
                      <SelectContent>
                        {jobTypes.map(type => (<SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <div className="flex gap-2">
                      {priorities.map(priority => (<button key={priority.value} type="button" onClick={() => setSelectedPriority(priority.value)} className={cn("flex-1 py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all", selectedPriority === priority.value
                ? `${priority.borderColor} bg-opacity-10`
                : 'border-gray-200 hover:border-gray-300')} style={{
                backgroundColor: selectedPriority === priority.value
                    ? priority.color + '20'
                    : undefined
            }}>
                          <div className={cn("w-3 h-3 rounded-full mx-auto mb-1", priority.color)}/>
                          {priority.label}
                        </button>))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="scheduledDate">Scheduled Date & Time</Label>
                    <div className="flex gap-2">
                      <Input type="date" id="scheduledDate"/>
                      <Input type="time" className="w-32"/>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input type="date" id="dueDate"/>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location / Site Address</Label>
                  <Textarea id="location" placeholder="Enter site address" defaultValue={selectedClientData?.address ?
            `${selectedClientData.address.street}, ${selectedClientData.address.city}, ${selectedClientData.address.state} - ${selectedClientData.address.pin}`
            : ''} rows={2}/>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="equipment">Equipment / Asset</Label>
                  <Input id="equipment" placeholder="What equipment is being serviced?"/>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Problem Description</Label>
                  <Textarea id="description" placeholder="Describe the problem or work required..." rows={4} required/>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="internalNotes">Internal Notes</Label>
                  <Textarea id="internalNotes" placeholder="Notes for internal use (not shown to technician)..." rows={3}/>
                </div>
              </CardContent>
            </Card>

            {/* Attachments */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Attachments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 transition-colors">
                  <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400"/>
                  <p className="text-sm text-gray-600 mb-2">
                    Drag and drop files here, or click to browse
                  </p>
                  <p className="text-xs text-gray-400">
                    Supports images, PDFs, and documents up to 10MB
                  </p>
                  <Input type="file" multiple className="hidden" id="file-upload" onChange={handleFileUpload}/>
                  <Button type="button" variant="outline" className="mt-4" onClick={() => document.getElementById('file-upload')?.click()}>
                    Browse Files
                  </Button>
                </div>

                {attachments.length > 0 && (<div className="mt-4 space-y-2">
                    {attachments.map((file, index) => (<div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                            <Upload className="w-5 h-5 text-teal-600"/>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{file.name}</p>
                            <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                          </div>
                        </div>
                        <button type="button" onClick={() => removeAttachment(index)} className="p-2 hover:bg-gray-200 rounded-lg">
                          <X className="w-4 h-4 text-gray-500"/>
                        </button>
                      </div>))}
                  </div>)}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button type="submit" className="w-full bg-teal-500 hover:bg-teal-600" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating...' : 'Create Job'}
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={() => navigate('/jobs')}>
                  Cancel
                </Button>
              </CardContent>
            </Card>

            {/* Client Info Preview */}
            {selectedClientData && (<Card>
                <CardHeader>
                  <CardTitle className="text-lg">Client Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-navy-500 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-white"/>
                    </div>
                    <div>
                      <p className="font-medium">{selectedClientData.companyName}</p>
                      <p className="text-sm text-gray-500">{selectedClientData.contactPerson}</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <AlertCircle className="w-4 h-4 text-gray-400"/>
                      <span>AMC: {selectedClientData.amcStatus === 'none' ? 'None' : selectedClientData.amcStatus}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-gray-400"/>
                      <span>Total Jobs: {selectedClientData.totalJobs}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </form>
    </div>);
}
