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
            iconGradient: 'from-sky-500 to-blue-400',
            trend: { value: 12, direction: 'up' },
            link: '/jobs',
        },
        {
            title: 'Jobs Completed This Month',
            value: mockDashboardStats.jobsCompletedThisMonth,
            icon: CheckCircle,
            iconGradient: 'from-emerald-500 to-teal-400',
            trend: { value: 8, direction: 'up' },
            link: '/jobs',
        },
        {
            title: 'Total Clients',
            value: mockDashboardStats.totalClients,
            icon: Users,
            iconGradient: 'from-violet-500 to-purple-400',
            trend: { value: 2, direction: 'up' },
            link: '/clients',
        },
        {
            title: 'AMC Renewals Due',
            value: mockDashboardStats.amcRenewalsDue,
            icon: Calendar,
            iconGradient: 'from-teal-500 to-cyan-400',
            alert: mockDashboardStats.amcRenewalsDue > 0,
            link: '/amc',
        },
        {
            title: 'Technicians On Job',
            value: mockDashboardStats.techniciansOnJob,
            icon: Wrench,
            iconGradient: 'from-amber-500 to-orange-400',
            link: '/technicians',
        },
    ];
    return (<div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 glass-stagger">
        {kpiCards.map((card) => {
            const Icon = card.icon;
            const isUp = card.trend?.direction === 'up';
            return (<div key={card.title} role="button" tabIndex={0} onClick={() => navigate(card.link)} onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(card.link);
                    }
                }} className={cn("glass-card glass-glow glass-specular", "p-5 rounded-2xl flex items-start justify-between gap-4", "hover:shadow-[var(--glass-shadow-xl)] transition-all duration-300 cursor-pointer", card.alert && "border-amber-300")}>
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", "bg-gradient-to-br", card.iconGradient, "shadow-[0_4px_16px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.30)]", "ring-1 ring-white/20")}>
                <Icon className="w-6 h-6 text-white drop-shadow-sm" />
              </div>

              <div className="text-right">
                <p className="text-3xl font-black tabular-nums tracking-tighter">{card.value}</p>
                <p className="text-xs text-muted-foreground/70 font-medium mt-0.5">{card.title}</p>

                {card.trend && (<span className={cn("inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-xs font-medium", isUp
                        ? "bg-emerald-500/12 text-emerald-700 border border-emerald-400/20 backdrop-blur-sm"
                        : "bg-red-500/12 text-red-700 border border-red-400/20 backdrop-blur-sm")}>
                    {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isUp ? '+' : '-'}
                    {card.trend.value}%
                  </span>)}

                {card.alert && (<span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/12 text-amber-800 border border-amber-400/20 backdrop-blur-sm">
                    <AlertTriangle className="w-3 h-3" />
                    Action needed
                  </span>)}
              </div>
            </div>);
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Jobs by Status Chart */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground/90 tracking-wide uppercase">Jobs by Status</h2>
            <span className="text-xs text-muted-foreground/70 font-medium">Last 30 days</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockJobStatusCounts}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--glass-surface-rgb) / 0.12)" />
                <XAxis dataKey="status" tickFormatter={(value) => statusLabels[value] || value} tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{
            background: "rgb(var(--glass-surface-rgb) / 0.82)",
            backdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgb(255 255 255 / var(--glass-border-alpha-strong))",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgb(0 0 0 / 0.12)",
        }} formatter={(value, name, props) => [
            value,
            statusLabels[props.payload.status] || props.payload.status,
        ]} labelFormatter={(label) => statusLabels[label] || label} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {mockJobStatusCounts.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.status === 'raised' ? '#F59E0B' :
                        entry.status === 'assigned' ? '#3B82F6' :
                            entry.status === 'in_progress' ? '#8B5CF6' :
                                entry.status === 'completed' ? '#10B981' :
                                    '#6B7280'} />))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Job Types Pie Chart */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground/90 tracking-wide uppercase">Job Types</h2>
            <span className="text-xs text-muted-foreground/70 font-medium">Breakdown</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={mockJobTypeCounts} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="count">
                  {mockJobTypeCounts.map((entry, index) => (<Cell key={`cell-${index}`} fill={jobTypeColors[entry.type] || '#6B7280'} />))}
                </Pie>
                <Tooltip contentStyle={{
            background: "rgb(var(--glass-surface-rgb) / 0.82)",
            backdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgb(255 255 255 / var(--glass-border-alpha-strong))",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgb(0 0 0 / 0.12)",
        }} formatter={(value, name, props) => [
            value,
            jobTypeLabels[props.payload.type] || props.payload.type,
        ]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {mockJobTypeCounts.map((item) => (<div key={item.type} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: jobTypeColors[item.type] }} />
                <span className="text-xs text-muted-foreground/70 font-medium">
                  {jobTypeLabels[item.type]} ({item.count})
                </span>
              </div>))}
          </div>
        </div>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Jobs */}
        <div className="glass-card rounded-2xl overflow-hidden p-0 lg:col-span-2">
          <div className="px-5 py-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground/90 tracking-wide uppercase">Recent Jobs</h2>
            <Button variant="ghost" size="sm" className="text-teal-600 glass-button rounded-xl" onClick={() => navigate('/jobs')}>
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 z-10 bg-[rgb(var(--glass-surface-rgb)/0.30)] backdrop-blur-lg backdrop-saturate-150 border-b border-white/20 [&_tr]:border-0">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Job ID</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Client</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Technician</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {recentJobs.map((job) => (<tr key={job.id} className="glass-table-row cursor-pointer" onClick={() => navigate(`/jobs/${job.id}`)}>
                    <td className="py-3 px-4 font-mono text-sm">{job.jobId}</td>
                    <td className="py-3 px-4 text-sm">{job.clientName}</td>
                    <td className="py-3 px-4 text-sm">{job.technicianName || '-'}</td>
                    <td className="py-3 px-4">
                      <Badge className={cn("text-xs", statusColors[job.status])}>{statusLabels[job.status]}</Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{job.dueDate || '-'}</td>
                  </tr>))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card rounded-2xl overflow-hidden p-0">
          <div className="px-5 py-4">
            <h2 className="text-sm font-semibold text-foreground/90 tracking-wide uppercase">Recent Activity</h2>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {recentActivity.map((log) => (<div key={log.id} className="glass-table-row px-5 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-emerald-500/20 to-teal-400/10 ring-1 ring-white/20">
                  <Clock className="w-4 h-4 text-teal-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{log.userName}</span> {log.action.replace('_', ' ')}{' '}
                    <span className="font-medium">{log.entityName}</span>
                  </p>
                  <p className="text-xs text-muted-foreground/70 font-medium mt-0.5">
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
        </div>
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
                return (<div key={amc.id} className="glass-table-row flex items-center justify-between px-4 py-3 rounded-xl">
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
              {technicianStatus.map((tech) => (<div key={tech.id} className="glass-table-row flex items-center justify-between px-4 py-3 rounded-xl">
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
