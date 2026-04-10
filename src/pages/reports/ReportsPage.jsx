import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, } from 'recharts';
import { FileText, Download, Filter, TrendingUp, Users, ClipboardList, DollarSign, } from 'lucide-react';
import { mockJobs, mockTechnicians, mockClients, mockAMCContracts } from '@/data/mockData';
import { cn } from '@/lib/utils';
const reportTypes = [
    { value: 'job_summary', label: 'Job Summary Report' },
    { value: 'technician_performance', label: 'Technician Performance Report' },
    { value: 'client_history', label: 'Client Service History Report' },
    { value: 'amc_status', label: 'AMC Status Report' },
    { value: 'attendance', label: 'Attendance Summary Report' },
];
const jobStatusData = [
    { name: 'Raised', value: 2 },
    { name: 'Assigned', value: 2 },
    { name: 'In Progress', value: 1 },
    { name: 'Completed', value: 2 },
    { name: 'Closed', value: 1 },
];
const jobTypeData = [
    { name: 'Repair', value: 2 },
    { name: 'Service', value: 2 },
    { name: 'Installation', value: 1 },
    { name: 'AMC Visit', value: 1 },
    { name: 'Inspection', value: 1 },
    { name: 'Emergency', value: 1 },
];
const monthlyJobsData = [
    { month: 'Jan', jobs: 8 },
    { month: 'Feb', jobs: 12 },
    { month: 'Mar', jobs: 10 },
    { month: 'Apr', jobs: 15 },
];
const COLORS = ['#0EA5E9', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#6366F1'];
export default function ReportsPage() {
    const [selectedReport, setSelectedReport] = useState('job_summary');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [technicianFilter, setTechnicianFilter] = useState('all');
    const [clientFilter, setClientFilter] = useState('all');
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2"/>
            Export PDF
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2"/>
            Export CSV
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <Select value={selectedReport} onValueChange={setSelectedReport}>
              <SelectTrigger className="w-56">
                <FileText className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="Report Type"/>
              </SelectTrigger>
              <SelectContent>
                {reportTypes.map(type => (<SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>))}
              </SelectContent>
            </Select>
            <Input type="date" placeholder="From" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-36"/>
            <Input type="date" placeholder="To" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-36"/>
            <Select value={technicianFilter} onValueChange={setTechnicianFilter}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="Technician"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Technicians</SelectItem>
                {mockTechnicians.map(tech => (<SelectItem key={tech.id} value={tech.id}>{tech.name}</SelectItem>))}
              </SelectContent>
            </Select>
            <Select value={clientFilter} onValueChange={setClientFilter}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="Client"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Clients</SelectItem>
                {mockClients.map(client => (<SelectItem key={client.id} value={client.id}>{client.companyName}</SelectItem>))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Jobs</p>
                <p className="text-3xl font-bold text-gray-900">{mockJobs.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <ClipboardList className="w-6 h-6 text-blue-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Technicians</p>
                <p className="text-3xl font-bold text-gray-900">{mockTechnicians.filter(t => t.status !== 'inactive').length}</p>
              </div>
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-teal-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Clients</p>
                <p className="text-3xl font-bold text-gray-900">{mockClients.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">AMC Contracts</p>
                <p className="text-3xl font-bold text-gray-900">{mockAMCContracts.length}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-emerald-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Jobs by Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Jobs by Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={jobStatusData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB"/>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }}/>
                  <YAxis tick={{ fontSize: 12 }}/>
                  <Tooltip />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {jobStatusData.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Jobs by Type */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Jobs by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={jobTypeData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                    {jobTypeData.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {jobTypeData.map((item, index) => (<div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}/>
                  <span className="text-xs text-gray-600">{item.name} ({item.value})</span>
                </div>))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Monthly Job Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyJobsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB"/>
                <XAxis dataKey="month" tick={{ fontSize: 12 }}/>
                <YAxis tick={{ fontSize: 12 }}/>
                <Tooltip />
                <Line type="monotone" dataKey="jobs" stroke="#0EA5E9" strokeWidth={3} dot={{ fill: '#0EA5E9', strokeWidth: 2 }}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Report Preview Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Report Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Job ID</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Client</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Technician</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody>
                {mockJobs.slice(0, 5).map((job) => (<tr key={job.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-mono text-sm">{job.jobId}</td>
                    <td className="py-3 px-4 text-sm">{job.title}</td>
                    <td className="py-3 px-4 text-sm">{job.clientName}</td>
                    <td className="py-3 px-4 text-sm">{job.technicianName || '-'}</td>
                    <td className="py-3 px-4">
                      <Badge className={cn("text-xs", job.status === 'raised' ? 'bg-amber-100 text-amber-700' :
                job.status === 'assigned' ? 'bg-blue-100 text-blue-700' :
                    job.status === 'in_progress' ? 'bg-purple-100 text-purple-700' :
                        job.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                            'bg-gray-100 text-gray-700')}>
                        {job.status.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm">{job.createdAt.split('T')[0]}</td>
                  </tr>))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>);
}
