import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Phone, Mail, Calendar, ArrowLeft, Edit, ClipboardList, FileText, Clock, User, AlertCircle, } from 'lucide-react';
import { mockTechnicians, mockJobs, mockServiceReports, mockAttendanceRecords } from '@/data/mockData';
import { cn } from '@/lib/utils';
const statusColors = {
    available: 'bg-emerald-100 text-emerald-700',
    on_job: 'bg-amber-100 text-amber-700',
    off_duty: 'bg-gray-100 text-gray-700',
    inactive: 'bg-red-100 text-red-700',
};
const jobStatusColors = {
    raised: 'bg-amber-100 text-amber-700',
    assigned: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-purple-100 text-purple-700',
    completed: 'bg-emerald-100 text-emerald-700',
    closed: 'bg-gray-100 text-gray-700',
};
export default function TechnicianDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const technician = mockTechnicians.find(t => t.id === id);
    if (!technician) {
        return (<div className="text-center py-12">
        <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
        <h3 className="text-lg font-medium text-gray-900">Technician not found</h3>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/technicians')}>
          <ArrowLeft className="w-4 h-4 mr-2"/>
          Back to Technicians
        </Button>
      </div>);
    }
    // Get assigned jobs
    const assignedJobs = mockJobs.filter(job => job.technicianId === id);
    // Get service reports
    const technicianReports = mockServiceReports.filter(report => report.technicianId === id);
    // Get attendance records
    const attendanceRecords = mockAttendanceRecords.filter(record => record.technicianId === id);
    // Calculate attendance stats
    const presentDays = attendanceRecords.filter(r => r.status === 'present').length;
    const totalDays = attendanceRecords.length;
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/technicians')}>
            <ArrowLeft className="w-4 h-4"/>
          </Button>
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 bg-teal-500">
              <AvatarFallback className="bg-teal-500 text-white text-xl font-semibold">
                {technician.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{technician.name}</h1>
              <Badge className={cn("mt-1", statusColors[technician.status])}>
                {technician.status.replace('_', ' ').toUpperCase()}
              </Badge>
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
            Assign Job
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="jobs">Assigned Jobs ({assignedJobs.length})</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="reports">Service Reports ({technicianReports.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Profile Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-medium">{technician.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400"/>
                      {technician.phone}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400"/>
                    {technician.email}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Joining Date</p>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400"/>
                    {technician.joiningDate}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Skills & Specialization</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {technician.skills.map(skill => (<Badge key={skill} variant="secondary" className="bg-teal-50 text-teal-700">
                        {skill}
                      </Badge>))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {technician.emergencyContactName ? (<>
                    <div>
                      <p className="text-sm text-gray-500">Contact Name</p>
                      <p className="font-medium flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400"/>
                        {technician.emergencyContactName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Contact Phone</p>
                      <p className="font-medium flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400"/>
                        {technician.emergencyContactPhone}
                      </p>
                    </div>
                  </>) : (<p className="text-gray-500">No emergency contact provided</p>)}
                
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500 mb-2">Notes / Remarks</p>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {technician.notes || 'No notes available'}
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
                <p className="text-2xl font-bold">{assignedJobs.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {assignedJobs.filter(j => j.status === 'completed' || j.status === 'closed').length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">In Progress</p>
                <p className="text-2xl font-bold text-amber-600">
                  {assignedJobs.filter(j => j.status === 'in_progress').length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Service Reports</p>
                <p className="text-2xl font-bold">{technicianReports.length}</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="jobs">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Assigned Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              {assignedJobs.length > 0 ? (<div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Job ID</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Title</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Client</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Due Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assignedJobs.map(job => (<tr key={job.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/jobs/${job.id}`)}>
                          <td className="py-3 px-2 font-mono text-sm">{job.jobId}</td>
                          <td className="py-3 px-2 text-sm">{job.title}</td>
                          <td className="py-3 px-2 text-sm">{job.clientName}</td>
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
                  <p>No jobs assigned yet</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Attendance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="bg-emerald-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Present Days</p>
                  <p className="text-2xl font-bold text-emerald-600">{presentDays}</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Absent Days</p>
                  <p className="text-2xl font-bold text-red-600">
                    {attendanceRecords.filter(r => r.status === 'absent').length}
                  </p>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Half Days</p>
                  <p className="text-2xl font-bold text-amber-600">
                    {attendanceRecords.filter(r => r.status === 'half_day').length}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Leaves</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {attendanceRecords.filter(r => r.status === 'leave').length}
                  </p>
                </div>
              </div>
              
              {attendanceRecords.length > 0 ? (<div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Check In</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Check Out</th>
                        <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceRecords.map(record => (<tr key={record.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-2 text-sm">{record.date}</td>
                          <td className="py-3 px-2">
                            <Badge className={cn("text-xs capitalize", record.status === 'present' ? 'bg-emerald-100 text-emerald-700' :
                    record.status === 'absent' ? 'bg-red-100 text-red-700' :
                        record.status === 'half_day' ? 'bg-amber-100 text-amber-700' :
                            'bg-blue-100 text-blue-700')}>
                              {record.status.replace('_', ' ')}
                            </Badge>
                          </td>
                          <td className="py-3 px-2 text-sm">{record.checkInTime || '-'}</td>
                          <td className="py-3 px-2 text-sm">{record.checkOutTime || '-'}</td>
                          <td className="py-3 px-2 text-sm text-gray-500">{record.notes || '-'}</td>
                        </tr>))}
                    </tbody>
                  </table>
                </div>) : (<div className="text-center py-8 text-gray-500">
                  <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300"/>
                  <p>No attendance records found</p>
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
              {technicianReports.length > 0 ? (<div className="space-y-4">
                  {technicianReports.map(report => (<div key={report.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/reports`)}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{report.reportId}</p>
                          <p className="text-sm text-gray-600">{report.clientName}</p>
                          <p className="text-sm text-gray-500">{report.date}</p>
                        </div>
                        <Badge className={cn("text-xs", report.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                    report.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                        report.status === 'reviewed' ? 'bg-amber-100 text-amber-700' :
                            'bg-gray-100 text-gray-700')}>
                          {report.status}
                        </Badge>
                      </div>
                    </div>))}
                </div>) : (<div className="text-center py-8 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300"/>
                  <p>No service reports submitted</p>
                </div>)}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>);
}
