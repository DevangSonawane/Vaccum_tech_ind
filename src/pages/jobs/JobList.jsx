import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Plus, Search, Filter, LayoutGrid, Table2, Calendar, GripVertical, Building2, User, AlertCircle, ClipboardList, } from 'lucide-react';
import { mockJobs, mockTechnicians, mockClients } from '@/data/mockData';
import { cn } from '@/lib/utils';
const statusColors = {
    raised: 'bg-amber-100 text-amber-700 border-amber-200',
    assigned: 'bg-blue-100 text-blue-700 border-blue-200',
    in_progress: 'bg-purple-100 text-purple-700 border-purple-200',
    completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    closed: 'bg-gray-100 text-gray-700 border-gray-200',
};
const statusLabels = {
    raised: 'Raised',
    assigned: 'Assigned',
    in_progress: 'In Progress',
    completed: 'Completed',
    closed: 'Closed',
};
const priorityVariants = {
    high: 'priority_high',
    medium: 'priority_medium',
    low: 'priority_low',
};
const columns = ['raised', 'assigned', 'in_progress', 'completed', 'closed'];
export default function JobList() {
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState('kanban');
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [technicianFilter, setTechnicianFilter] = useState('all');
    const [clientFilter, setClientFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    // Filter jobs
    const filteredJobs = mockJobs.filter(job => {
        const matchesSearch = job.jobId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.clientName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
        const matchesTechnician = technicianFilter === 'all' || job.technicianId === technicianFilter;
        const matchesClient = clientFilter === 'all' || job.clientId === clientFilter;
        const matchesPriority = priorityFilter === 'all' || job.priority === priorityFilter;
        return matchesSearch && matchesStatus && matchesTechnician && matchesClient && matchesPriority;
    });
    // Group jobs by status for Kanban
    const jobsByStatus = columns.reduce((acc, status) => {
        acc[status] = filteredJobs.filter(job => job.status === status);
        return acc;
    }, {});
    // Check if job is overdue
    const isOverdue = (dueDate) => {
        if (!dueDate)
            return false;
        return new Date(dueDate) < new Date();
    };
    return (<div className="space-y-6">
      {/* Filters */}
      <div className="glass rounded-2xl px-4 py-3 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <Input placeholder="Search jobs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36">
              <Filter className="w-4 h-4 mr-2"/>
              <SelectValue placeholder="Status"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {columns.map(status => (<SelectItem key={status} value={status}>{statusLabels[status]}</SelectItem>))}
            </SelectContent>
          </Select>
          <Select value={technicianFilter} onValueChange={setTechnicianFilter}>
            <SelectTrigger className="w-40">
              <User className="w-4 h-4 mr-2"/>
              <SelectValue placeholder="Technician"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Technicians</SelectItem>
              {mockTechnicians.map(tech => (<SelectItem key={tech.id} value={tech.id}>{tech.name}</SelectItem>))}
            </SelectContent>
          </Select>
          <Select value={clientFilter} onValueChange={setClientFilter}>
            <SelectTrigger className="w-40">
              <Building2 className="w-4 h-4 mr-2"/>
              <SelectValue placeholder="Client"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Clients</SelectItem>
              {mockClients.map(client => (<SelectItem key={client.id} value={client.id}>{client.companyName}</SelectItem>))}
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-32">
              <AlertCircle className="w-4 h-4 mr-2"/>
              <SelectValue placeholder="Priority"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <div className="glass rounded-2xl p-1.5 flex gap-1">
            <Button variant={viewMode === 'kanban' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('kanban')}>
              <LayoutGrid className="w-4 h-4 mr-1"/>
              Kanban
            </Button>
            <Button variant={viewMode === 'table' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('table')}>
              <Table2 className="w-4 h-4 mr-1"/>
              Table
            </Button>
          </div>
          <Button className="bg-teal-500 hover:bg-teal-600" onClick={() => navigate('/jobs/create')}>
            <Plus className="w-4 h-4 mr-2"/>
            Create Job
          </Button>
        </div>
      </div>

      {/* Kanban View */}
      {viewMode === 'kanban' ? (<div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map(status => (<div key={status} className="min-w-[300px] flex-1">
              <div className={cn("glass flex items-center justify-between p-3 rounded-t-2xl border-t-2", status === 'raised' ? 'border-t-amber-400' :
                    status === 'assigned' ? 'border-t-blue-400' :
                        status === 'in_progress' ? 'border-t-purple-400' :
                            status === 'completed' ? 'border-t-emerald-400' :
                                'border-t-gray-400')}>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm">{statusLabels[status]}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {jobsByStatus[status].length}
                  </Badge>
                </div>
                <GripVertical className="w-4 h-4 text-gray-400"/>
              </div>
              <div className="glass-card p-3 rounded-b-2xl min-h-[400px] space-y-3">
                {jobsByStatus[status].map(job => (<Card key={job.id} className="cursor-pointer hover-lift" onClick={() => navigate(`/jobs/${job.id}`)}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-mono text-xs text-gray-500">{job.jobId}</span>
                        <Badge className="text-xs" variant={priorityVariants[job.priority]}>
                          {job.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-sm mb-3 line-clamp-2">{job.title}</h4>
                      <div className="space-y-2 text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-3.5 h-3.5"/>
                          <span className="truncate">{job.clientName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5"/>
                          <span className={cn(!job.technicianName && "text-red-500")}>
                            {job.technicianName || 'Unassigned'}
                          </span>
                        </div>
                        {job.dueDate && (<div className={cn("flex items-center gap-2", isOverdue(job.dueDate) && "text-red-600")}>
                            <Calendar className="w-3.5 h-3.5"/>
                            <span>{job.dueDate}</span>
                            {isOverdue(job.dueDate) && (<span className="text-red-600 font-medium">(Overdue)</span>)}
                          </div>)}
                      </div>
                    </CardContent>
                  </Card>))}
                {jobsByStatus[status].length === 0 && (<div className="text-center py-8 text-gray-400 text-sm">
                    No jobs
                  </div>)}
              </div>
            </div>))}
        </div>) : (
        /* Table View */
        <div className="glass-card rounded-2xl overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 z-10 bg-[rgb(var(--glass-surface-rgb)/0.30)] backdrop-blur-lg backdrop-saturate-150 border-b border-white/20 [&_tr]:border-0">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Job ID</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Title</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Client</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Technician</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Type</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Priority</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job) => (<tr key={job.id} className="glass-table-row cursor-pointer" onClick={() => navigate(`/jobs/${job.id}`)}>
                      <td className="py-3 px-4 font-mono text-sm">{job.jobId}</td>
                      <td className="py-3 px-4 text-sm">{job.title}</td>
                      <td className="py-3 px-4 text-sm">{job.clientName}</td>
                      <td className="py-3 px-4 text-sm">
                        <span className={cn(!job.technicianName && "text-red-500")}>
                          {job.technicianName || 'Unassigned'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm capitalize">{job.type.replace('_', ' ')}</td>
                      <td className="py-3 px-4">
                        <Badge className={cn("text-xs", statusColors[job.status])}>
                          {statusLabels[job.status]}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className="text-xs" variant={priorityVariants[job.priority]}>
                          {job.priority.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <span className={cn(isOverdue(job.dueDate) && "text-red-600 font-medium")}>
                          {job.dueDate || '-'}
                        </span>
                      </td>
                    </tr>))}
              </tbody>
            </table>
          </div>
        </div>)}

      {filteredJobs.length === 0 && (<div className="text-center py-12">
          <ClipboardList className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
          <h3 className="text-lg font-medium text-gray-900">No jobs found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>)}
    </div>);
}
