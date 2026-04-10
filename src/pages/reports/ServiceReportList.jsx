import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Plus, Search, Filter, FileText, CheckCircle, Clock, Eye, Edit, Printer, } from 'lucide-react';
import { mockServiceReports, mockTechnicians, mockClients } from '@/data/mockData';
import { cn } from '@/lib/utils';
const statusColors = {
    draft: 'bg-gray-100 text-gray-700',
    submitted: 'bg-blue-100 text-blue-700',
    reviewed: 'bg-amber-100 text-amber-700',
    approved: 'bg-emerald-100 text-emerald-700',
};
export default function ServiceReportList() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [technicianFilter, setTechnicianFilter] = useState('all');
    const [clientFilter, setClientFilter] = useState('all');
    // Filter reports
    const filteredReports = mockServiceReports.filter(report => {
        const matchesSearch = report.reportId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            report.jobId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            report.clientName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
        const matchesTechnician = technicianFilter === 'all' || report.technicianId === technicianFilter;
        const matchesClient = clientFilter === 'all' || report.clientId === clientFilter;
        return matchesSearch && matchesStatus && matchesTechnician && matchesClient;
    });
    // Calculate stats
    const totalReports = mockServiceReports.length;
    const pendingReview = mockServiceReports.filter(r => r.status === 'submitted' || r.status === 'reviewed').length;
    const approvedThisMonth = mockServiceReports.filter(r => {
        const reportDate = new Date(r.date);
        const now = new Date();
        return r.status === 'approved' && reportDate.getMonth() === now.getMonth();
    }).length;
    return (<div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Reports</p>
                <p className="text-3xl font-bold text-gray-900">{totalReports}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <FileText className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Review</p>
                <p className="text-3xl font-bold text-amber-600">{pendingReview}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <Clock className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Approved This Month</p>
                <p className="text-3xl font-bold text-emerald-600">{approvedThisMonth}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <CheckCircle className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header with Filters */}
      <div className="glass rounded-2xl px-4 py-3 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <Input placeholder="Search reports..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36">
              <Filter className="w-4 h-4 mr-2"/>
              <SelectValue placeholder="Status"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="reviewed">Reviewed</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
            </SelectContent>
          </Select>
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
        <Button className="bg-teal-500 hover:bg-teal-600" onClick={() => navigate('/reports/create')}>
          <Plus className="w-4 h-4 mr-2"/>
          Create Report
        </Button>
      </div>

      {/* Reports Table */}
      <div className="glass-card rounded-2xl overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="sticky top-0 z-10 bg-[rgb(var(--glass-surface-rgb)/0.30)] backdrop-blur-lg backdrop-saturate-150 border-b border-white/20 [&_tr]:border-0">
              <tr>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Report ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Job ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Client</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Technician</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (<tr key={report.id} className="glass-table-row">
                    <td className="py-3 px-4 font-mono text-sm">{report.reportId}</td>
                    <td className="py-3 px-4 font-mono text-sm">{report.jobId}</td>
                    <td className="py-3 px-4 text-sm">{report.clientName}</td>
                    <td className="py-3 px-4 text-sm">{report.technicianName}</td>
                    <td className="py-3 px-4 text-sm">{report.date}</td>
                    <td className="py-3 px-4">
                      <Badge className={cn("text-xs", statusColors[report.status])}>
                        {report.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4"/>
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Edit className="w-4 h-4"/>
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Printer className="w-4 h-4"/>
                        </Button>
                      </div>
                    </td>
                  </tr>))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredReports.length === 0 && (<div className="text-center py-12">
          <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
          <h3 className="text-lg font-medium text-gray-900">No reports found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>)}
    </div>);
}
