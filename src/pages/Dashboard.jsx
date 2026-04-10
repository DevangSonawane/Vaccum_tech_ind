import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, } from 'recharts';
import { ClipboardList, CheckCircle, Users, Calendar, Wrench, TrendingUp, TrendingDown, ArrowRight, Clock, AlertTriangle, } from 'lucide-react';
import { mockDashboardStats, mockJobStatusCounts, mockJobTypeCounts, mockJobs, mockAMCContracts, mockTechnicians, mockAuditLogs, } from '@/data/mockData';
import { cn } from '@/lib/utils';
const statusColors = {
    raised: 'bg-amber-100 text-amber-700',
    assigned: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-purple-100 text-purple-700',
    completed: 'bg-emerald-100 text-emerald-700',
    closed: 'bg-gray-100 text-gray-700',
};
const statusLabels = {
    raised: 'Raised',
    assigned: 'Assigned',
    in_progress: 'In Progress',
    completed: 'Completed',
    closed: 'Closed',
};
const jobTypeColors = {
    repair: '#F59E0B',
    service: '#0EA5E9',
    installation: '#10B981',
    amc_visit: '#8B5CF6',
    inspection: '#6366F1',
    emergency: '#EF4444',
};
const jobTypeLabels = {
    repair: 'Repair',
    service: 'Service',
    installation: 'Installation',
    amc_visit: 'AMC Visit',
    inspection: 'Inspection',
    emergency: 'Emergency',
};
export default function Dashboard() {
    const navigate = useNavigate();
    // Get recent jobs
    const recentJobs = [...mockJobs]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 10);
    // Get AMC renewals due
    const amcRenewals = mockAMCContracts
        .filter(amc => amc.status === 'expiring_soon')
        .slice(0, 5);
    // Get technician availability
    const technicianStatus = mockTechnicians.slice(0, 6);
    // Get recent activity
    const recentActivity = mockAuditLogs.slice(0, 8);
    const kpiCards = [
        {
            title: 'Total Active Jobs',
            value: mockDashboardStats.totalActiveJobs,
            icon: ClipboardList,
            color: 'bg-blue-500',
            trend: { value: 12, direction: 'up' },
            link: '/jobs',
        },
        {
            title: 'Jobs Completed This Month',
            value: mockDashboardStats.jobsCompletedThisMonth,
            icon: CheckCircle,
            color: 'bg-emerald-500',
            trend: { value: 8, direction: 'up' },
            link: '/jobs',
        },
        {
            title: 'Total Clients',
            value: mockDashboardStats.totalClients,
            icon: Users,
            color: 'bg-purple-500',
            trend: { value: 2, direction: 'up' },
            link: '/clients',
        },
        {
            title: 'AMC Renewals Due',
            value: mockDashboardStats.amcRenewalsDue,
            icon: Calendar,
            color: 'bg-amber-500',
            alert: mockDashboardStats.amcRenewalsDue > 0,
            link: '/amc',
        },
        {
            title: 'Technicians On Job',
            value: mockDashboardStats.techniciansOnJob,
            icon: Wrench,
            color: 'bg-teal-500',
            link: '/technicians',
        },
    ];
    return (<div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((card) => (<Card key={card.title} className={cn("cursor-pointer hover-lift", card.alert && "border-amber-300")} onClick={() => navigate(card.link)}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{card.title}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{card.value}</p>
                  {card.trend && (<div className="flex items-center gap-1 mt-2">
                      {card.trend.direction === 'up' ? (<TrendingUp className="w-4 h-4 text-emerald-500"/>) : (<TrendingDown className="w-4 h-4 text-red-500"/>)}
                      <span className={cn("text-xs font-medium", card.trend.direction === 'up' ? 'text-emerald-600' : 'text-red-600')}>
                        {card.trend.value}%
                      </span>
                      <span className="text-xs text-muted-foreground/70">vs last month</span>
                    </div>)}
                  {card.alert && (<div className="flex items-center gap-1 mt-2">
                      <AlertTriangle className="w-4 h-4 text-amber-500"/>
                      <span className="text-xs text-amber-600 font-medium">Action needed</span>
                    </div>)}
                </div>
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", card.color)}>
                  <card.icon className="w-6 h-6 text-white"/>
                </div>
              </div>
            </CardContent>
          </Card>))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Jobs by Status Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Jobs by Status (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockJobStatusCounts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB"/>
                  <XAxis dataKey="status" tickFormatter={(value) => statusLabels[value] || value} tick={{ fontSize: 12 }}/>
                  <YAxis tick={{ fontSize: 12 }}/>
                  <Tooltip formatter={(value, name, props) => [
            value,
            statusLabels[props.payload.status] || props.payload.status
        ]} labelFormatter={(label) => statusLabels[label] || label}/>
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {mockJobStatusCounts.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.status === 'raised' ? '#F59E0B' :
                entry.status === 'assigned' ? '#3B82F6' :
                    entry.status === 'in_progress' ? '#8B5CF6' :
                        entry.status === 'completed' ? '#10B981' :
                            '#6B7280'}/>))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Job Types Pie Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Job Types Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={mockJobTypeCounts} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="count">
                    {mockJobTypeCounts.map((entry, index) => (<Cell key={`cell-${index}`} fill={jobTypeColors[entry.type] || '#6B7280'}/>))}
                  </Pie>
                  <Tooltip formatter={(value, name, props) => [
            value,
            jobTypeLabels[props.payload.type] || props.payload.type
        ]}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {mockJobTypeCounts.map((item) => (<div key={item.type} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: jobTypeColors[item.type] }}/>
                  <span className="text-xs text-gray-600">
                    {jobTypeLabels[item.type]} ({item.count})
                  </span>
                </div>))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Jobs */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Jobs</CardTitle>
            <Button variant="ghost" size="sm" className="text-teal-600" onClick={() => navigate('/jobs')}>
              View All <ArrowRight className="w-4 h-4 ml-1"/>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/60">
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase">Job ID</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase">Client</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase">Technician</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase">Status</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase">Due Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentJobs.map((job) => (<tr key={job.id} className="border-b border-border/60 hover:bg-muted/40 cursor-pointer transition-colors" onClick={() => navigate(`/jobs/${job.id}`)}>
                      <td className="py-3 px-2 font-mono text-sm">{job.jobId}</td>
                      <td className="py-3 px-2 text-sm">{job.clientName}</td>
                      <td className="py-3 px-2 text-sm">{job.technicianName || '-'}</td>
                      <td className="py-3 px-2">
                        <Badge className={cn("text-xs", statusColors[job.status])}>
                          {statusLabels[job.status]}
                        </Badge>
                      </td>
                      <td className="py-3 px-2 text-sm text-muted-foreground">{job.dueDate || '-'}</td>
                    </tr>))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {recentActivity.map((log) => (<div key={log.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-teal-600"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{log.userName}</span>
                      {' '}{log.action.replace('_', ' ')}{' '}
                      <span className="font-medium">{log.entityName}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {new Date(log.timestamp).toLocaleString('en-IN', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
            })}
                    </p>
                  </div>
                </div>))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fourth Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AMC Renewals Due */}
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">AMC Renewals Due</CardTitle>
            <Button variant="ghost" size="sm" className="text-teal-600" onClick={() => navigate('/amc')}>
              View All <ArrowRight className="w-4 h-4 ml-1"/>
            </Button>
          </CardHeader>
          <CardContent>
            {amcRenewals.length > 0 ? (<div className="space-y-3">
                {amcRenewals.map((amc) => {
                const daysLeft = Math.ceil((new Date(amc.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                return (<div key={amc.id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg border border-amber-100">
                      <div>
                        <p className="font-medium text-sm">{amc.clientName}</p>
                        <p className="text-xs text-muted-foreground">{amc.equipment}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-amber-700">{daysLeft} days left</p>
                        <p className="text-xs text-muted-foreground">Expires {amc.endDate}</p>
                      </div>
                    </div>);
            })}
              </div>) : (<div className="text-center py-8 text-muted-foreground">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-emerald-500"/>
                <p>No AMC renewals due</p>
              </div>)}
          </CardContent>
        </Card>

        {/* Technician Availability */}
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Technician Availability</CardTitle>
            <Button variant="ghost" size="sm" className="text-teal-600" onClick={() => navigate('/technicians')}>
              View All <ArrowRight className="w-4 h-4 ml-1"/>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {technicianStatus.map((tech) => (<div key={tech.id} className="flex items-center justify-between p-3 bg-muted/40 rounded-lg border border-border/60">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-3 h-3 rounded-full", tech.status === 'available' ? 'bg-emerald-500' :
                tech.status === 'on_job' ? 'bg-amber-500' :
                    tech.status === 'off_duty' ? 'bg-gray-400' :
                        'bg-red-500')}/>
                    <span className="font-medium text-sm">{tech.name}</span>
                  </div>
                  <Badge className={cn("text-xs capitalize", tech.status === 'available' ? 'bg-emerald-100 text-emerald-700' :
                tech.status === 'on_job' ? 'bg-amber-100 text-amber-700' :
                    tech.status === 'off_duty' ? 'bg-gray-100 text-gray-700' :
                        'bg-red-100 text-red-700')}>
                    {tech.status.replace('_', ' ')}
                  </Badge>
                </div>))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>);
}
