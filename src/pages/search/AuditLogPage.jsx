import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { History, Search, Filter, Download, User, Calendar, Clock, Edit, Plus, Trash2, LogIn, ArrowRightLeft, } from 'lucide-react';
import { mockAuditLogs, mockUsers } from '@/data/mockData';
import { cn } from '@/lib/utils';
const actionIcons = {
    created: Plus,
    updated: Edit,
    deleted: Trash2,
    status_changed: ArrowRightLeft,
    login: LogIn,
    logout: LogIn,
};
const actionColors = {
    created: 'bg-emerald-100 text-emerald-700',
    updated: 'bg-blue-100 text-blue-700',
    deleted: 'bg-red-100 text-red-700',
    status_changed: 'bg-amber-100 text-amber-700',
    login: 'bg-purple-100 text-purple-700',
    logout: 'bg-gray-100 text-gray-700',
};
export default function AuditLogPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [actionFilter, setActionFilter] = useState('all');
    const [userFilter, setUserFilter] = useState('all');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    // Filter logs
    const filteredLogs = mockAuditLogs.filter(log => {
        const matchesSearch = log.entityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.details?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesAction = actionFilter === 'all' || log.action === actionFilter;
        const matchesUser = userFilter === 'all' || log.userId === userFilter;
        return matchesSearch && matchesAction && matchesUser;
    });
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Audit Log</h1>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2"/>
          Export
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
              <Input placeholder="Search audit log..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-36">
                <Filter className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="Action"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="created">Created</SelectItem>
                <SelectItem value="updated">Updated</SelectItem>
                <SelectItem value="deleted">Deleted</SelectItem>
                <SelectItem value="status_changed">Status Changed</SelectItem>
                <SelectItem value="login">Login</SelectItem>
              </SelectContent>
            </Select>
            <Select value={userFilter} onValueChange={setUserFilter}>
              <SelectTrigger className="w-40">
                <User className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="User"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                {mockUsers.map(user => (<SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>))}
              </SelectContent>
            </Select>
            <Input type="date" placeholder="From" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-36"/>
            <Input type="date" placeholder="To" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-36"/>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Timestamp</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Action</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Entity</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => {
            const ActionIcon = actionIcons[log.action] || History;
            return (<tr key={log.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-gray-400"/>
                          {new Date(log.timestamp).toLocaleDateString()}
                          <Clock className="w-4 h-4 text-gray-400 ml-2"/>
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">
                              {log.userName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <span className="text-sm">{log.userName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={cn("text-xs", actionColors[log.action])}>
                          <ActionIcon className="w-3 h-3 mr-1"/>
                          {log.action.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <span className="text-sm font-medium">{log.entityName}</span>
                          <span className="text-xs text-gray-400 ml-2">({log.entityType})</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-600">{log.details}</p>
                      </td>
                    </tr>);
        })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing 1-{filteredLogs.length} of {filteredLogs.length} records
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>);
}
