import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit, Calendar, Plus, Bell, Building2, AlertCircle, User, } from 'lucide-react';
import { mockAMCContracts } from '@/data/mockData';
import { cn } from '@/lib/utils';
export default function AMCDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const amc = mockAMCContracts.find(a => a.id === id);
    if (!amc) {
        return (<div className="text-center py-12">
        <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
        <h3 className="text-lg font-medium text-gray-900">AMC contract not found</h3>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/amc')}>
          <ArrowLeft className="w-4 h-4 mr-2"/>
          Back to AMC List
        </Button>
      </div>);
    }
    const daysUntilExpiry = Math.ceil((new Date(amc.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/amc')}>
            <ArrowLeft className="w-4 h-4"/>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{amc.amcId}</h1>
              <Badge className={cn(amc.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
            amc.status === 'expiring_soon' ? 'bg-amber-100 text-amber-700' :
                'bg-red-100 text-red-700')}>
                {amc.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            <p className="text-gray-600">{amc.clientName}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2"/>
            Edit
          </Button>
          {amc.status === 'expiring_soon' && (<Button className="bg-amber-500 hover:bg-amber-600">
              <Bell className="w-4 h-4 mr-2"/>
              Send Renewal Reminder
            </Button>)}
        </div>
      </div>

      {/* Renewal Alert */}
      {amc.status === 'expiring_soon' && (<div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center gap-4">
          <AlertCircle className="w-6 h-6 text-amber-600"/>
          <div className="flex-1">
            <p className="font-medium text-amber-800">Contract Expiring Soon</p>
            <p className="text-sm text-amber-700">
              This contract expires in {daysUntilExpiry} days. Consider sending a renewal reminder.
            </p>
          </div>
          <Button size="sm" className="bg-amber-500 hover:bg-amber-600">
            <Bell className="w-4 h-4 mr-2"/>
            Send Reminder
          </Button>
        </div>)}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contract Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contract Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Client</p>
                <p className="font-medium flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400"/>
                  {amc.clientName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">AMC Value</p>
                <p className="font-medium">₹{amc.amcValue.toLocaleString('en-IN')}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Equipment Covered</p>
              <p className="font-medium">{amc.equipment}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Start Date</p>
                <p className="font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400"/>
                  {amc.startDate}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">End Date</p>
                <p className="font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400"/>
                  {amc.endDate}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Visits Per Year</p>
                <p className="font-medium">{amc.visitsPerYear}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Assigned Technician</p>
                <p className="font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-400"/>
                  {amc.assignedTechnicianName || 'Not assigned'}
                </p>
              </div>
            </div>
            {amc.terms && (<div className="pt-4 border-t">
                <p className="text-sm text-gray-500 mb-2">Terms & Conditions</p>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{amc.terms}</p>
              </div>)}
          </CardContent>
        </Card>

        {/* Visit Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Visit Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-emerald-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-emerald-600">
                  {amc.visits.filter(v => v.status === 'completed').length}
                </p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {amc.visits.filter(v => v.status === 'scheduled').length}
                </p>
                <p className="text-sm text-gray-600">Scheduled</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-red-600">
                  {amc.visits.filter(v => v.status === 'overdue').length}
                </p>
                <p className="text-sm text-gray-600">Overdue</p>
              </div>
            </div>
            <Button className="w-full bg-teal-500 hover:bg-teal-600">
              <Plus className="w-4 h-4 mr-2"/>
              Schedule Next Visit
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Visit History */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Visit History</CardTitle>
          <Button size="sm" className="bg-teal-500 hover:bg-teal-600">
            <Plus className="w-4 h-4 mr-2"/>
            Schedule Visit
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Visit No</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Scheduled Date</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Actual Date</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Technician</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Report</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {amc.visits.map((visit) => (<tr key={visit.visitNo} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm">{visit.visitNo}</td>
                    <td className="py-3 px-2 text-sm">{visit.scheduledDate}</td>
                    <td className="py-3 px-2 text-sm">{visit.actualDate || '-'}</td>
                    <td className="py-3 px-2 text-sm">{visit.technicianName || '-'}</td>
                    <td className="py-3 px-2 text-sm">{visit.reportId || '-'}</td>
                    <td className="py-3 px-2">
                      <Badge className={cn("text-xs", visit.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                visit.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700')}>
                        {visit.status.toUpperCase()}
                      </Badge>
                    </td>
                  </tr>))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>);
}
