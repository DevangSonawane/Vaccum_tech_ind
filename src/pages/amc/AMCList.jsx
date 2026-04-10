import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Plus, Search, Filter, Calendar, AlertTriangle, XCircle, Clock, Eye, Bell, } from 'lucide-react';
import { mockAMCContracts } from '@/data/mockData';
import { cn } from '@/lib/utils';
export default function AMCList() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    // Filter AMCs
    const filteredAMCs = mockAMCContracts.filter(amc => {
        const matchesSearch = amc.amcId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            amc.clientName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || amc.status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    // Calculate stats
    const totalAMC = mockAMCContracts.length;
    const expiringThisMonth = mockAMCContracts.filter(a => a.status === 'expiring_soon').length;
    const expired = mockAMCContracts.filter(a => a.status === 'expired').length;
    return (<div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total AMC Clients</p>
                <p className="text-3xl font-bold text-gray-900">{totalAMC}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Expiring This Month</p>
                <p className="text-3xl font-bold text-amber-600">{expiringThisMonth}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-amber-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Expired</p>
                <p className="text-3xl font-bold text-red-600">{expired}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Due This Week</p>
                <p className="text-3xl font-bold text-purple-600">2</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-purple-600"/>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header with Filters */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <Input placeholder="Search AMC contracts..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36">
              <Filter className="w-4 h-4 mr-2"/>
              <SelectValue placeholder="Status"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="expiring_soon">Expiring Soon</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-teal-500 hover:bg-teal-600">
          <Plus className="w-4 h-4 mr-2"/>
          Add AMC
        </Button>
      </div>

      {/* AMC Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">AMC ID</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Client</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Equipment</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Period</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Visits</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Next Visit</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAMCs.map((amc) => (<tr key={amc.id} className={cn("border-b hover:bg-gray-50 cursor-pointer", amc.status === 'expired' && "bg-red-50", amc.status === 'expiring_soon' && "bg-amber-50")} onClick={() => navigate(`/amc/${amc.id}`)}>
                    <td className="py-3 px-4 font-mono text-sm">{amc.amcId}</td>
                    <td className="py-3 px-4 text-sm">{amc.clientName}</td>
                    <td className="py-3 px-4 text-sm text-gray-600 line-clamp-1">{amc.equipment}</td>
                    <td className="py-3 px-4 text-sm">{amc.startDate} to {amc.endDate}</td>
                    <td className="py-3 px-4 text-sm">
                      {amc.visits.filter(v => v.status === 'completed').length} / {amc.visitsPerYear}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {amc.visits.find(v => v.status === 'scheduled' || v.status === 'overdue')?.scheduledDate || '-'}
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={cn("text-xs", amc.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                amc.status === 'expiring_soon' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700')}>
                        {amc.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4"/>
                        </Button>
                        {amc.status === 'expiring_soon' && (<Button size="sm" variant="ghost" className="text-amber-600">
                            <Bell className="w-4 h-4"/>
                          </Button>)}
                      </div>
                    </td>
                  </tr>))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredAMCs.length === 0 && (<div className="text-center py-12">
          <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
          <h3 className="text-lg font-medium text-gray-900">No AMC contracts found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>)}
    </div>);
}
