import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, } from '@/components/ui/dialog';
import { Phone, Plus, Search, Filter, Building2, MapPin, LayoutGrid, Table2, Eye, ClipboardList, CheckCircle, } from 'lucide-react';
import { mockClients, mockJobs } from '@/data/mockData';
import { cn } from '@/lib/utils';
const amcStatusColors = {
    active: 'bg-emerald-100 text-emerald-700',
    expired: 'bg-red-100 text-red-700',
    none: 'bg-gray-100 text-gray-700',
};
export default function ClientList() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [amcFilter, setAmcFilter] = useState('all');
    const [cityFilter, setCityFilter] = useState('all');
    const [viewMode, setViewMode] = useState('grid');
    const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
    // Get unique cities
    const cities = Array.from(new Set(mockClients.map(c => c.address.city))).sort();
    // Filter clients
    const filteredClients = mockClients.filter(client => {
        const matchesSearch = client.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            client.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
            client.phone.includes(searchQuery);
        const matchesAMC = amcFilter === 'all' || client.amcStatus === amcFilter;
        const matchesCity = cityFilter === 'all' || client.address.city === cityFilter;
        return matchesSearch && matchesAMC && matchesCity;
    });
    // Calculate stats
    const totalClients = mockClients.length;
    const activeAMCClients = mockClients.filter(c => c.amcStatus === 'active').length;
    const jobsThisMonth = mockJobs.filter(j => {
        const jobDate = new Date(j.createdAt);
        const now = new Date();
        return jobDate.getMonth() === now.getMonth() && jobDate.getFullYear() === now.getFullYear();
    }).length;
    return (<div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Clients</p>
                <p className="text-3xl font-bold text-gray-900">{totalClients}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-violet-500 to-purple-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <Building2 className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active AMC Clients</p>
                <p className="text-3xl font-bold text-gray-900">{activeAMCClients}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-teal-500 to-cyan-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <CheckCircle className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Jobs This Month</p>
                <p className="text-3xl font-bold text-gray-900">{jobsThisMonth}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <ClipboardList className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header with Filters */}
      <div className="glass rounded-2xl px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <Input placeholder="Search clients..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
          </div>
          <div className="flex gap-2">
            <Select value={amcFilter} onValueChange={setAmcFilter}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="AMC Status"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All AMC Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
            <Select value={cityFilter} onValueChange={setCityFilter}>
              <SelectTrigger className="w-40">
                <MapPin className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="City"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map(city => (<SelectItem key={city} value={city}>{city}</SelectItem>))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="glass rounded-2xl p-1.5 flex gap-1">
            <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('grid')}>
              <LayoutGrid className="w-4 h-4"/>
            </Button>
            <Button variant={viewMode === 'table' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('table')}>
              <Table2 className="w-4 h-4"/>
            </Button>
          </div>
          <Dialog open={isAddDrawerOpen} onOpenChange={setIsAddDrawerOpen}>
            <DialogTrigger asChild>
              <Button className="bg-teal-500 hover:bg-teal-600">
                <Plus className="w-4 h-4 mr-2"/>
                Add Client
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Client</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Company / Client Name</label>
                    <Input placeholder="Enter company name"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Person</label>
                    <Input placeholder="Enter contact person name"/>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input placeholder="Enter phone number"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Alternate Phone</label>
                    <Input placeholder="Enter alternate phone"/>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input type="email" placeholder="Enter email address"/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Address</label>
                  <Input placeholder="Street address"/>
                  <div className="grid grid-cols-3 gap-2">
                    <Input placeholder="City"/>
                    <Input placeholder="State"/>
                    <Input placeholder="PIN Code"/>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">GSTIN (Optional)</label>
                  <Input placeholder="Enter GSTIN"/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Equipment / Products</label>
                  <Input placeholder="Enter equipment (comma separated)"/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Notes / Special Instructions</label>
                  <textarea className="glass-input w-full min-h-[80px] px-4 py-2 rounded-xl text-sm text-foreground placeholder:text-muted-foreground/60 outline-none" placeholder="Additional notes..."/>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => setIsAddDrawerOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-teal-500 hover:bg-teal-600">
                    Add Client
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Clients Display */}
      {viewMode === 'grid' ? (<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredClients.map((client) => (<Card key={client.id} className="hover-lift">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12 bg-navy-500">
                      <AvatarFallback className="bg-navy-500 text-white font-semibold">
                        {client.companyName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-gray-900 line-clamp-1">{client.companyName}</h3>
                      <p className="text-sm text-gray-500">{client.contactPerson}</p>
                    </div>
                  </div>
                  <Badge className={cn("text-xs", amcStatusColors[client.amcStatus])}>
                    {client.amcStatus === 'none' ? 'No AMC' : client.amcStatus}
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400"/>
                    {client.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400"/>
                    {client.address.city}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-sm">
                    <span className="text-gray-500">Total Jobs: </span>
                    <span className="font-medium">{client.totalJobs}</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => navigate(`/clients/${client.id}`)} className="rounded-xl">
                    <Eye className="w-4 h-4 mr-1"/>
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>))}
        </div>) : (<div className="glass-card rounded-2xl overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 z-10 bg-[rgb(var(--glass-surface-rgb)/0.30)] backdrop-blur-lg backdrop-saturate-150 border-b border-white/20 [&_tr]:border-0">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Client Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Contact Person</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Phone</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">City</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">AMC Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Total Jobs</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((client) => (<tr key={client.id} className="glass-table-row cursor-pointer" onClick={() => navigate(`/clients/${client.id}`)}>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8 bg-navy-500">
                            <AvatarFallback className="bg-navy-500 text-white text-xs">
                              {client.companyName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm">{client.companyName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">{client.contactPerson}</td>
                      <td className="py-3 px-4 text-sm">{client.phone}</td>
                      <td className="py-3 px-4 text-sm">{client.address.city}</td>
                      <td className="py-3 px-4">
                        <Badge className={cn("text-xs", amcStatusColors[client.amcStatus])}>
                          {client.amcStatus === 'none' ? 'No AMC' : client.amcStatus}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm">{client.totalJobs}</td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4"/>
                        </Button>
                      </td>
                    </tr>))}
              </tbody>
            </table>
          </div>
        </div>)}

      {filteredClients.length === 0 && (<div className="text-center py-12">
          <Building2 className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
          <h3 className="text-lg font-medium text-gray-900">No clients found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>)}

    </div>);
}
