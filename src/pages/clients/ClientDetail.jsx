import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Phone, Mail, MapPin, ArrowLeft, Edit, Building2, FileText, DollarSign, Calendar, ClipboardList, AlertCircle, } from 'lucide-react';
import { mockClients, mockJobs, mockQuotations, mockServiceReports, mockAMCContracts } from '@/data/mockData';
import { cn } from '@/lib/utils';
const amcStatusColors = {
    active: 'bg-emerald-100 text-emerald-700',
    expired: 'bg-red-100 text-red-700',
    none: 'bg-gray-100 text-gray-700',
};
const jobStatusColors = {
    raised: 'bg-amber-100 text-amber-700',
    assigned: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-purple-100 text-purple-700',
    completed: 'bg-emerald-100 text-emerald-700',
    closed: 'bg-gray-100 text-gray-700',
};
const quotationStatusColors = {
    draft: 'bg-gray-100 text-gray-700',
    sent: 'bg-blue-100 text-blue-700',
    accepted: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700',
    expired: 'bg-amber-100 text-amber-700',
};
export default function ClientDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const client = mockClients.find(c => c.id === id);
    if (!client) {
        return (<div className="text-center py-12">
        <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
        <h3 className="text-lg font-medium text-gray-900">Client not found</h3>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/clients')}>
          <ArrowLeft className="w-4 h-4 mr-2"/>
          Back to Clients
        </Button>
      </div>);
    }
    // Get client's jobs
    const clientJobs = mockJobs.filter(job => job.clientId === id);
    // Get client's quotations
    const clientQuotations = mockQuotations.filter(q => q.clientId === id);
    // Get client's service reports
    const clientReports = mockServiceReports.filter(r => r.clientId === id);
    // Get client's AMC contracts
    const clientAMC = mockAMCContracts.find(a => a.clientId === id);
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/clients')}>
            <ArrowLeft className="w-4 h-4"/>
          </Button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-navy-500 rounded-xl flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white"/>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{client.companyName}</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-gray-600">{client.contactPerson}</span>
                <Badge className={cn(amcStatusColors[client.amcStatus])}>
                  {client.amcStatus === 'none' ? 'No AMC' : client.amcStatus.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        <div className="glass rounded-2xl p-1.5 flex gap-1.5">
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button className="bg-teal-500 hover:bg-teal-600" onClick={() => navigate('/jobs/create')}>
            <ClipboardList className="w-4 h-4 mr-2" />
            Create Job
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="jobs">Jobs ({clientJobs.length})</TabsTrigger>
          <TabsTrigger value="quotations">Quotations ({clientQuotations.length})</TabsTrigger>
          <TabsTrigger value="reports">Service Reports ({clientReports.length})</TabsTrigger>
          <TabsTrigger value="amc">AMC Details</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Contact Person</p>
                  <p className="font-medium">{client.contactPerson}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400"/>
                    {client.phone}
                  </p>
                  {client.alternatePhone && (<p className="font-medium flex items-center gap-2 mt-1 text-gray-600">
                      <Phone className="w-4 h-4 text-gray-400"/>
                      {client.alternatePhone} (Alternate)
                    </p>)}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400"/>
                    {client.email}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5"/>
                    <span>
                      {client.address.street}<br />
                      {client.address.city}, {client.address.state} - {client.address.pin}
                    </span>
                  </p>
                </div>
                {client.gstin && (<div>
                    <p className="text-sm text-gray-500">GSTIN</p>
                    <p className="font-medium">{client.gstin}</p>
                  </div>)}
              </CardContent>
            </Card>

            {/* Equipment & Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Equipment & Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-2">Equipment / Products Installed</p>
                  <div className="flex flex-wrap gap-2">
                    {client.equipment.map((eq, idx) => (<Badge key={idx} variant="secondary" className="bg-teal-50 text-teal-700">
                        {eq}
                      </Badge>))}
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500 mb-2">Notes / Special Instructions</p>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {client.notes || 'No notes available'}
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500">Client Since</p>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400"/>
                    {new Date(client.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Total Jobs</p>
                <p className="text-2xl font-bold">{client.totalJobs}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Open Jobs</p>
                <p className="text-2xl font-bold text-amber-600">
                  {clientJobs.filter(j => j.status !== 'completed' && j.status !== 'closed').length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Quotations</p>
                <p className="text-2xl font-bold">{clientQuotations.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">AMC Status</p>
                <p className={cn("text-lg font-bold", client.amcStatus === 'active' ? 'text-emerald-600' :
            client.amcStatus === 'expired' ? 'text-red-600' :
                'text-gray-600')}>
                  {client.amcStatus === 'none' ? 'No AMC' : client.amcStatus.toUpperCase()}
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="jobs">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">All Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              {clientJobs.length > 0 ? (<div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Job ID</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Title</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Technician</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Due Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clientJobs.map(job => (<tr key={job.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/jobs/${job.id}`)}>
                          <td className="py-3 px-2 font-mono text-sm">{job.jobId}</td>
                          <td className="py-3 px-2 text-sm">{job.title}</td>
                          <td className="py-3 px-2 text-sm">{job.technicianName || '-'}</td>
                          <td className="py-3 px-2">
                            <Badge className={cn("text-xs", jobStatusColors[job.status])}>
                              {job.status.replace('_', ' ')}
                            </Badge>
                          </td>
                          <td className="py-3 px-2 text-sm">{job.dueDate || '-'}</td>
                        </tr>))}
                    </tbody>
                  </table>
                </div>) : (<div className="text-center py-8 text-gray-500">
                  <ClipboardList className="w-12 h-12 mx-auto mb-3 text-gray-300"/>
                  <p>No jobs found for this client</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quotations">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quotations</CardTitle>
            </CardHeader>
            <CardContent>
              {clientQuotations.length > 0 ? (<div className="space-y-4">
                  {clientQuotations.map(quote => (<div key={quote.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate('/quotations')}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{quote.quotationNo}</p>
                          <p className="text-sm text-gray-600">Date: {quote.date}</p>
                          <p className="text-sm text-gray-600">Valid Until: {quote.validUntil}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">₹{quote.total.toLocaleString('en-IN')}</p>
                          <Badge className={cn("text-xs mt-1", quotationStatusColors[quote.status])}>
                            {quote.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>))}
                </div>) : (<div className="text-center py-8 text-gray-500">
                  <DollarSign className="w-12 h-12 mx-auto mb-3 text-gray-300"/>
                  <p>No quotations found for this client</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Service Reports</CardTitle>
            </CardHeader>
            <CardContent>
              {clientReports.length > 0 ? (<div className="space-y-4">
                  {clientReports.map(report => (<div key={report.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate('/reports')}>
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
                  <p>No service reports found for this client</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="amc">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AMC Contract Details</CardTitle>
            </CardHeader>
            <CardContent>
              {clientAMC ? (<div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-500">AMC ID</p>
                      <p className="font-medium">{clientAMC.amcId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <Badge className={cn(clientAMC.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                clientAMC.status === 'expiring_soon' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700')}>
                        {clientAMC.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Contract Period</p>
                      <p className="font-medium">{clientAMC.startDate} to {clientAMC.endDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">AMC Value</p>
                      <p className="font-medium">₹{clientAMC.amcValue.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Visits Per Year</p>
                      <p className="font-medium">{clientAMC.visitsPerYear}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Assigned Technician</p>
                      <p className="font-medium">{clientAMC.assignedTechnicianName || 'Not assigned'}</p>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-500 mb-3">Visit History</p>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 px-2 text-xs font-medium text-gray-500 uppercase">Visit No</th>
                            <th className="text-left py-2 px-2 text-xs font-medium text-gray-500 uppercase">Scheduled Date</th>
                            <th className="text-left py-2 px-2 text-xs font-medium text-gray-500 uppercase">Actual Date</th>
                            <th className="text-left py-2 px-2 text-xs font-medium text-gray-500 uppercase">Technician</th>
                            <th className="text-left py-2 px-2 text-xs font-medium text-gray-500 uppercase">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {clientAMC.visits.map(visit => (<tr key={visit.visitNo} className="border-b hover:bg-gray-50">
                              <td className="py-2 px-2 text-sm">{visit.visitNo}</td>
                              <td className="py-2 px-2 text-sm">{visit.scheduledDate}</td>
                              <td className="py-2 px-2 text-sm">{visit.actualDate || '-'}</td>
                              <td className="py-2 px-2 text-sm">{visit.technicianName || '-'}</td>
                              <td className="py-2 px-2">
                                <Badge className={cn("text-xs", visit.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                    visit.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700')}>
                                  {visit.status.toUpperCase()}
                                </Badge>
                              </td>
                            </tr>))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>) : (<div className="text-center py-12 text-gray-500">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
                  <h3 className="text-lg font-medium text-gray-900">No AMC Contract</h3>
                  <p className="mt-1">This client does not have an active AMC contract</p>
                  <Button className="mt-4 bg-teal-500 hover:bg-teal-600">
                    Create AMC Contract
                  </Button>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>);
}
