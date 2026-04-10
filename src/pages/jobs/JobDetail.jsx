import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Edit, UserPlus, CheckCircle, Building2, User, MapPin, Calendar, Clock, AlertCircle, FileText, Image, DollarSign, Send, History, } from 'lucide-react';
import { mockJobs, mockServiceReports, mockGalleryImages, mockQuotations, mockAuditLogs } from '@/data/mockData';
import { cn } from '@/lib/utils';
const statusColors = {
    raised: 'bg-amber-100 text-amber-700',
    assigned: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-purple-100 text-purple-700',
    completed: 'bg-emerald-100 text-emerald-700',
    closed: 'bg-gray-100 text-gray-700',
};
const priorityColors = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-amber-100 text-amber-700',
    low: 'bg-emerald-100 text-emerald-700',
};
const statusSteps = ['raised', 'assigned', 'in_progress', 'completed', 'closed'];
export default function JobDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('details');
    const [newNote, setNewNote] = useState('');
    const job = mockJobs.find(j => j.id === id);
    if (!job) {
        return (<div className="text-center py-12">
        <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
        <h3 className="text-lg font-medium text-gray-900">Job not found</h3>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/jobs')}>
          <ArrowLeft className="w-4 h-4 mr-2"/>
          Back to Jobs
        </Button>
      </div>);
    }
    // Get related data
    const jobReports = mockServiceReports.filter(r => r.jobId === id);
    const jobImages = mockGalleryImages.filter(img => img.jobId === id);
    const jobQuotations = mockQuotations.filter(q => q.clientId === job.clientId);
    const jobActivity = mockAuditLogs.filter(log => log.entityId === id);
    const currentStepIndex = statusSteps.indexOf(job.status);
    const handleAddNote = () => {
        if (newNote.trim()) {
            // In real app, this would add a note
            setNewNote('');
        }
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/jobs')}>
            <ArrowLeft className="w-4 h-4"/>
          </Button>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{job.jobId}</h1>
              <Badge className={cn(statusColors[job.status])}>
                {job.status.replace('_', ' ').toUpperCase()}
              </Badge>
              <Badge className={cn(priorityColors[job.priority])}>
                {job.priority.toUpperCase()}
              </Badge>
            </div>
            <p className="text-gray-600 mt-1">{job.title}</p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2"/>
            Edit
          </Button>
          {!job.technicianId && (<Button variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              <UserPlus className="w-4 h-4 mr-2"/>
              Assign Technician
            </Button>)}
          {job.status !== 'closed' && (<Button variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
              <CheckCircle className="w-4 h-4 mr-2"/>
              {job.status === 'completed' ? 'Close Job' : 'Change Status'}
            </Button>)}
        </div>
      </div>

      {/* Status Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {statusSteps.map((step, index) => (<div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm", index <= currentStepIndex
                ? 'bg-teal-500 text-white'
                : 'bg-gray-200 text-gray-500')}>
                    {index < currentStepIndex ? (<CheckCircle className="w-5 h-5"/>) : (index + 1)}
                  </div>
                  <span className={cn("text-xs mt-2 font-medium capitalize", index <= currentStepIndex ? 'text-teal-600' : 'text-gray-400')}>
                    {step.replace('_', ' ')}
                  </span>
                </div>
                {index < statusSteps.length - 1 && (<div className={cn("flex-1 h-1 mx-2", index < currentStepIndex ? 'bg-teal-500' : 'bg-gray-200')}/>)}
              </div>))}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-white border">
          <TabsTrigger value="details">Job Details</TabsTrigger>
          <TabsTrigger value="timeline">Timeline / Activity</TabsTrigger>
          <TabsTrigger value="reports">Service Reports ({jobReports.length})</TabsTrigger>
          <TabsTrigger value="images">Images ({jobImages.length})</TabsTrigger>
          <TabsTrigger value="quotations">Quotations</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Job Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Job Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Job Type</p>
                    <p className="font-medium capitalize">{job.type.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Priority</p>
                    <Badge className={cn(priorityColors[job.priority])}>
                      {job.priority.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Client</p>
                  <p className="font-medium flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-400"/>
                    {job.clientName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Technician</p>
                  <p className="font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400"/>
                    {job.technicianName ? (<span className="flex items-center gap-2">
                        <Avatar className="w-6 h-6 bg-teal-500">
                          <AvatarFallback className="bg-teal-500 text-white text-xs">
                            {job.technicianName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        {job.technicianName}
                      </span>) : (<span className="text-red-500">Not assigned</span>)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location / Site Address</p>
                  <p className="font-medium flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5"/>
                    {job.location}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Scheduled Date</p>
                    <p className="font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400"/>
                      {job.scheduledDate || 'Not scheduled'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Due Date</p>
                    <p className={cn("font-medium flex items-center gap-2", job.dueDate && new Date(job.dueDate) < new Date() && "text-red-600")}>
                      <Clock className="w-4 h-4"/>
                      {job.dueDate || 'Not set'}
                    </p>
                  </div>
                </div>
                {job.equipment && (<div>
                    <p className="text-sm text-gray-500">Equipment / Asset</p>
                    <p className="font-medium">{job.equipment}</p>
                  </div>)}
              </CardContent>
            </Card>

            {/* Description & Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Description & Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-2">Problem Description</p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">{job.description}</p>
                  </div>
                </div>
                {job.internalNotes && (<div>
                    <p className="text-sm text-gray-500 mb-2">Internal Notes</p>
                    <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                      <p className="text-sm text-amber-800">{job.internalNotes}</p>
                    </div>
                  </div>)}
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500">Created</p>
                  <p className="text-sm">
                    {new Date(job.createdAt).toLocaleString('en-IN')} by {job.createdBy}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {jobActivity.map((activity, index) => (<div key={activity.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                        <History className="w-5 h-5 text-teal-600"/>
                      </div>
                      {index < jobActivity.length - 1 && (<div className="w-0.5 flex-1 bg-gray-200 my-2"/>)}
                    </div>
                    <div className="flex-1 pb-6">
                      <p className="font-medium">{activity.action.replace('_', ' ').toUpperCase()}</p>
                      <p className="text-sm text-gray-600">{activity.details}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(activity.timestamp).toLocaleString('en-IN')} by {activity.userName}
                      </p>
                    </div>
                  </div>))}
                
                {/* Add Note */}
                <div className="flex gap-4 pt-4 border-t">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Send className="w-5 h-5 text-gray-500"/>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium mb-2">Add Note / Update</p>
                    <div className="flex gap-2">
                      <Input placeholder="Type your update..." value={newNote} onChange={(e) => setNewNote(e.target.value)} className="flex-1"/>
                      <Button onClick={handleAddNote} className="bg-teal-500 hover:bg-teal-600">
                        Add
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Linked Service Reports</CardTitle>
            </CardHeader>
            <CardContent>
              {jobReports.length > 0 ? (<div className="space-y-4">
                  {jobReports.map(report => (<div key={report.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate('/reports')}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{report.reportId}</p>
                          <p className="text-sm text-gray-600">Technician: {report.technicianName}</p>
                          <p className="text-sm text-gray-600">Date: {report.date}</p>
                        </div>
                        <Badge className={cn("text-xs", report.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                    report.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                        report.status === 'reviewed' ? 'bg-amber-100 text-amber-700' :
                            'bg-gray-100 text-gray-700')}>
                          {report.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>))}
                </div>) : (<div className="text-center py-8 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300"/>
                  <p>No service reports linked to this job</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="images">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Uploaded Images</CardTitle>
            </CardHeader>
            <CardContent>
              {jobImages.length > 0 ? (<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {jobImages.map(image => (<div key={image.id} className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-90 transition-opacity" onClick={() => navigate('/gallery')}>
                      <img src={image.thumbnail} alt={image.caption || 'Job image'} className="w-full h-full object-cover"/>
                    </div>))}
                </div>) : (<div className="text-center py-8 text-gray-500">
                  <Image className="w-12 h-12 mx-auto mb-3 text-gray-300"/>
                  <p>No images uploaded for this job</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quotations">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Linked Quotations</CardTitle>
            </CardHeader>
            <CardContent>
              {jobQuotations.length > 0 ? (<div className="space-y-4">
                  {jobQuotations.map(quote => (<div key={quote.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate('/quotations')}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{quote.quotationNo}</p>
                          <p className="text-sm text-gray-600">Date: {quote.date}</p>
                          <p className="text-sm text-gray-600">Valid Until: {quote.validUntil}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">₹{quote.total.toLocaleString('en-IN')}</p>
                          <Badge className={cn("text-xs mt-1", quote.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' :
                    quote.status === 'sent' ? 'bg-blue-100 text-blue-700' :
                        quote.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700')}>
                            {quote.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>))}
                </div>) : (<div className="text-center py-8 text-gray-500">
                  <DollarSign className="w-12 h-12 mx-auto mb-3 text-gray-300"/>
                  <p>No quotations linked to this job</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>);
}
