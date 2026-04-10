import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Plus, Search, Filter, FileSpreadsheet, CheckCircle, Clock, XCircle, Send, Eye, Edit, Download, } from 'lucide-react';
import { mockQuotations } from '@/data/mockData';
import { cn } from '@/lib/utils';
const statusColors = {
    draft: 'bg-gray-100 text-gray-700',
    sent: 'bg-blue-100 text-blue-700',
    accepted: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700',
    expired: 'bg-amber-100 text-amber-700',
};
export default function QuotationList() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    // Filter quotations
    const filteredQuotations = mockQuotations.filter(quote => {
        const matchesSearch = quote.quotationNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
            quote.clientName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    // Calculate stats
    const totalQuotes = mockQuotations.length;
    const pending = mockQuotations.filter(q => q.status === 'sent').length;
    const accepted = mockQuotations.filter(q => q.status === 'accepted').length;
    const rejected = mockQuotations.filter(q => q.status === 'rejected').length;
    return (<div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Quotes</p>
                <p className="text-3xl font-bold text-gray-900">{totalQuotes}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-500 to-blue-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <FileSpreadsheet className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending</p>
                <p className="text-3xl font-bold text-amber-600">{pending}</p>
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
                <p className="text-sm text-gray-500">Accepted</p>
                <p className="text-3xl font-bold text-emerald-600">{accepted}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <CheckCircle className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Rejected</p>
                <p className="text-3xl font-bold text-red-600">{rejected}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-red-500 to-pink-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <XCircle className="w-6 h-6 text-white drop-shadow-sm" />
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
            <Input placeholder="Search quotations..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36">
              <Filter className="w-4 h-4 mr-2"/>
              <SelectValue placeholder="Status"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="accepted">Accepted</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-teal-500 hover:bg-teal-600" onClick={() => navigate('/quotations/create')}>
          <Plus className="w-4 h-4 mr-2"/>
          Create Quotation
        </Button>
      </div>

      {/* Quotations Table */}
      <div className="glass-card rounded-2xl overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="sticky top-0 z-10 bg-[rgb(var(--glass-surface-rgb)/0.30)] backdrop-blur-lg backdrop-saturate-150 border-b border-white/20 [&_tr]:border-0">
              <tr>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Quote No.</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Client</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Amount</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Valid Until</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuotations.map((quote) => (<tr key={quote.id} className="glass-table-row">
                    <td className="py-3 px-4 font-mono text-sm">{quote.quotationNo}</td>
                    <td className="py-3 px-4 text-sm">{quote.clientName}</td>
                    <td className="py-3 px-4 text-sm">{quote.date}</td>
                    <td className="py-3 px-4 text-sm font-medium">
                      ₹{quote.total.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={cn("text-xs", statusColors[quote.status])}>
                        {quote.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm">{quote.validUntil}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4"/>
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Edit className="w-4 h-4"/>
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Download className="w-4 h-4"/>
                        </Button>
                        {quote.status === 'draft' && (<Button size="sm" variant="ghost" className="text-blue-600">
                            <Send className="w-4 h-4"/>
                          </Button>)}
                      </div>
                    </td>
                  </tr>))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredQuotations.length === 0 && (<div className="text-center py-12">
          <FileSpreadsheet className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
          <h3 className="text-lg font-medium text-gray-900">No quotations found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>)}
    </div>);
}
