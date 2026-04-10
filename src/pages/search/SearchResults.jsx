import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Building2, ClipboardList, Wrench, FileText, DollarSign, AlertCircle, } from 'lucide-react';
import { mockJobs, mockClients, mockTechnicians, mockServiceReports, mockQuotations } from '@/data/mockData';
import { cn } from '@/lib/utils';
export default function SearchResults() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [searchQuery, setSearchQuery] = useState(query);
    // Search across all entities
    const jobResults = mockJobs.filter(job => job.jobId.toLowerCase().includes(query.toLowerCase()) ||
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.clientName.toLowerCase().includes(query.toLowerCase()));
    const clientResults = mockClients.filter(client => client.companyName.toLowerCase().includes(query.toLowerCase()) ||
        client.contactPerson.toLowerCase().includes(query.toLowerCase()) ||
        client.phone.includes(query));
    const technicianResults = mockTechnicians.filter(tech => tech.name.toLowerCase().includes(query.toLowerCase()) ||
        tech.email.toLowerCase().includes(query.toLowerCase()) ||
        tech.phone.includes(query) ||
        tech.skills.some(skill => skill.toLowerCase().includes(query.toLowerCase())));
    const reportResults = mockServiceReports.filter(report => report.reportId.toLowerCase().includes(query.toLowerCase()) ||
        report.jobId.toLowerCase().includes(query.toLowerCase()) ||
        report.clientName.toLowerCase().includes(query.toLowerCase()));
    const quotationResults = mockQuotations.filter(quote => quote.quotationNo.toLowerCase().includes(query.toLowerCase()) ||
        quote.clientName.toLowerCase().includes(query.toLowerCase()));
    const totalResults = jobResults.length + clientResults.length + technicianResults.length +
        reportResults.length + quotationResults.length;
    const handleSearch = (e) => {
        e.preventDefault();
        setSearchParams({ q: searchQuery });
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Search Results</h1>
        <p className="text-gray-500">
          {totalResults} results for "{query}"
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="relative max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
        <Input placeholder="Search jobs, clients, technicians..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-12 h-12"/>
      </form>

      {/* Results */}
      <div className="space-y-8">
        {/* Clients */}
        {clientResults.length > 0 && (<section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-500"/>
              Clients ({clientResults.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clientResults.map(client => (<Card key={client.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate(`/clients/${client.id}`)}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{client.companyName}</h3>
                        <p className="text-sm text-gray-500">{client.contactPerson}</p>
                        <p className="text-sm text-gray-400">{client.phone}</p>
                      </div>
                      <Badge className={cn(client.amcStatus === 'active' ? 'bg-emerald-100 text-emerald-700' :
                    client.amcStatus === 'expired' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700')}>
                        {client.amcStatus === 'none' ? 'No AMC' : client.amcStatus}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>))}
            </div>
          </section>)}

        {/* Jobs */}
        {jobResults.length > 0 && (<section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-amber-500"/>
              Jobs ({jobResults.length})
            </h2>
            <div className="space-y-3">
              {jobResults.map(job => (<Card key={job.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate(`/jobs/${job.id}`)}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-gray-500">{job.jobId}</span>
                          <Badge className={cn("text-xs", job.status === 'raised' ? 'bg-amber-100 text-amber-700' :
                    job.status === 'assigned' ? 'bg-blue-100 text-blue-700' :
                        job.status === 'in_progress' ? 'bg-purple-100 text-purple-700' :
                            job.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                                'bg-gray-100 text-gray-700')}>
                            {job.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <h3 className="font-medium mt-1">{job.title}</h3>
                        <p className="text-sm text-gray-500">{job.clientName}</p>
                      </div>
                      <Badge className={cn("text-xs", job.priority === 'high' ? 'bg-red-100 text-red-700' :
                    job.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700')}>
                        {job.priority}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>))}
            </div>
          </section>)}

        {/* Technicians */}
        {technicianResults.length > 0 && (<section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-teal-500"/>
              Technicians ({technicianResults.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {technicianResults.map(tech => (<Card key={tech.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate(`/technicians/${tech.id}`)}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {tech.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-medium">{tech.name}</h3>
                        <p className="text-sm text-gray-500">{tech.phone}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {tech.skills.slice(0, 3).map(skill => (<span key={skill} className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                              {skill}
                            </span>))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>))}
            </div>
          </section>)}

        {/* Service Reports */}
        {reportResults.length > 0 && (<section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-500"/>
              Service Reports ({reportResults.length})
            </h2>
            <div className="space-y-3">
              {reportResults.map(report => (<Card key={report.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/reports')}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-gray-500">{report.reportId}</span>
                          <span className="text-sm text-gray-400">{report.jobId}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{report.clientName}</p>
                        <p className="text-sm text-gray-400">Technician: {report.technicianName}</p>
                      </div>
                      <Badge className={cn("text-xs", report.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                    report.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                        report.status === 'reviewed' ? 'bg-amber-100 text-amber-700' :
                            'bg-gray-100 text-gray-700')}>
                        {report.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>))}
            </div>
          </section>)}

        {/* Quotations */}
        {quotationResults.length > 0 && (<section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-500"/>
              Quotations ({quotationResults.length})
            </h2>
            <div className="space-y-3">
              {quotationResults.map(quote => (<Card key={quote.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/quotations')}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-sm text-gray-500">{quote.quotationNo}</span>
                        <p className="text-sm text-gray-600 mt-1">{quote.clientName}</p>
                        <p className="text-sm text-gray-400">Valid until: {quote.validUntil}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">₹{quote.total.toLocaleString('en-IN')}</p>
                        <Badge className={cn("text-xs mt-1", quote.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' :
                    quote.status === 'sent' ? 'bg-blue-100 text-blue-700' :
                        quote.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700')}>
                          {quote.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>))}
            </div>
          </section>)}

        {/* No Results */}
        {totalResults === 0 && (<div className="text-center py-12">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
            <h3 className="text-lg font-medium text-gray-900">No results found</h3>
            <p className="text-gray-500 mt-1">Try a different search term</p>
          </div>)}
      </div>
    </div>);
}
