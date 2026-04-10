import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { ArrowLeft, Plus, Trash2, Printer, Save, XCircle, Upload, Image, } from 'lucide-react';
import { mockJobs } from '@/data/mockData';
import { toast } from 'sonner';
export default function CreateReport() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedJob, setSelectedJob] = useState('');
    const [status, setStatus] = useState('draft');
    const [readings, setReadings] = useState([
        { parameter: '', expectedValue: '', actualValue: '', status: 'ok' }
    ]);
    const [parts, setParts] = useState([]);
    const [observations, setObservations] = useState(['']);
    const selectedJobData = mockJobs.find(j => j.id === selectedJob);
    const addReading = () => {
        setReadings([...readings, { parameter: '', expectedValue: '', actualValue: '', status: 'ok' }]);
    };
    const removeReading = (index) => {
        setReadings(readings.filter((_, i) => i !== index));
    };
    const updateReading = (index, field, value) => {
        const newReadings = [...readings];
        newReadings[index] = { ...newReadings[index], [field]: value };
        setReadings(newReadings);
    };
    const addPart = () => {
        setParts([...parts, { name: '', partNo: '', quantity: 1, unit: 'pcs' }]);
    };
    const removePart = (index) => {
        setParts(parts.filter((_, i) => i !== index));
    };
    const updatePart = (index, field, value) => {
        const newParts = [...parts];
        newParts[index] = { ...newParts[index], [field]: value };
        setParts(newParts);
    };
    const addObservation = () => {
        setObservations([...observations, '']);
    };
    const updateObservation = (index, value) => {
        const newObservations = [...observations];
        newObservations[index] = value;
        setObservations(newObservations);
    };
    const removeObservation = (index) => {
        setObservations(observations.filter((_, i) => i !== index));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success(status === 'submitted' ? 'Report submitted successfully!' : 'Report saved as draft');
        navigate('/reports');
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/reports')}>
            <ArrowLeft className="w-4 h-4"/>
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Create Service Report</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Printer className="w-4 h-4 mr-2"/>
            Print Preview
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Report Header */}
        <Card className="border-2">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-navy-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">VDT</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-navy-600">VDT India</h2>
                  <p className="text-sm text-gray-500">Vacuum Drying Technology</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Report ID</p>
                <p className="font-mono text-lg font-bold">RPT-2026-024</p>
                <p className="text-sm text-gray-500 mt-1">{new Date().toLocaleDateString('en-IN')}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Reference */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Job Reference</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Job</Label>
                  <Select value={selectedJob} onValueChange={setSelectedJob}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a job"/>
                    </SelectTrigger>
                    <SelectContent>
                      {mockJobs.map(job => (<SelectItem key={job.id} value={job.id}>
                          {job.jobId} - {job.title}
                        </SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                
                {selectedJobData && (<div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-500">Client</p>
                      <p className="font-medium">{selectedJobData.clientName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Site Address</p>
                      <p className="font-medium">{selectedJobData.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Technician</p>
                      <p className="font-medium">{selectedJobData.technicianName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Equipment</p>
                      <p className="font-medium">{selectedJobData.equipment || '-'}</p>
                    </div>
                  </div>)}
              </CardContent>
            </Card>

            {/* Equipment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Equipment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Equipment Name</Label>
                    <Input placeholder="Enter equipment name"/>
                  </div>
                  <div className="space-y-2">
                    <Label>Model / Serial No.</Label>
                    <Input placeholder="Enter model/serial number"/>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Installation Date</Label>
                    <Input type="date"/>
                  </div>
                  <div className="space-y-2">
                    <Label>Last Service Date</Label>
                    <Input type="date"/>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Observations Checklist */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Observations Checklist</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={addObservation}>
                  <Plus className="w-4 h-4 mr-1"/>
                  Add
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {observations.map((obs, index) => (<div key={index} className="flex gap-2">
                    <Input placeholder="Enter observation item" value={obs} onChange={(e) => updateObservation(index, e.target.value)}/>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeObservation(index)}>
                      <Trash2 className="w-4 h-4 text-red-500"/>
                    </Button>
                  </div>))}
              </CardContent>
            </Card>

            {/* Readings / Measurements */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Readings / Measurements</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={addReading}>
                  <Plus className="w-4 h-4 mr-1"/>
                  Add Row
                </Button>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 px-2 text-sm font-medium">Parameter</th>
                        <th className="text-left py-2 px-2 text-sm font-medium">Expected Value</th>
                        <th className="text-left py-2 px-2 text-sm font-medium">Actual Value</th>
                        <th className="text-left py-2 px-2 text-sm font-medium">Status</th>
                        <th className="w-10"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {readings.map((reading, index) => (<tr key={index} className="border-b">
                          <td className="py-2 px-2">
                            <Input value={reading.parameter} onChange={(e) => updateReading(index, 'parameter', e.target.value)} placeholder="e.g., Vacuum Level" className="text-sm"/>
                          </td>
                          <td className="py-2 px-2">
                            <Input value={reading.expectedValue} onChange={(e) => updateReading(index, 'expectedValue', e.target.value)} placeholder="e.g., < 100 mbar" className="text-sm"/>
                          </td>
                          <td className="py-2 px-2">
                            <Input value={reading.actualValue} onChange={(e) => updateReading(index, 'actualValue', e.target.value)} placeholder="e.g., 85 mbar" className="text-sm"/>
                          </td>
                          <td className="py-2 px-2">
                            <Select value={reading.status} onValueChange={(v) => updateReading(index, 'status', v)}>
                              <SelectTrigger className="text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="ok">OK</SelectItem>
                                <SelectItem value="needs_attention">Needs Attention</SelectItem>
                                <SelectItem value="critical">Critical</SelectItem>
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="py-2 px-2">
                            <Button type="button" variant="ghost" size="icon" onClick={() => removeReading(index)}>
                              <Trash2 className="w-4 h-4 text-red-500"/>
                            </Button>
                          </td>
                        </tr>))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Work Done */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Work Done Description</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea placeholder="Describe the work performed..." rows={4}/>
              </CardContent>
            </Card>

            {/* Parts Replaced */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Parts Replaced</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={addPart}>
                  <Plus className="w-4 h-4 mr-1"/>
                  Add Row
                </Button>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 px-2 text-sm font-medium">Part Name</th>
                        <th className="text-left py-2 px-2 text-sm font-medium">Part No.</th>
                        <th className="text-left py-2 px-2 text-sm font-medium">Qty</th>
                        <th className="text-left py-2 px-2 text-sm font-medium">Unit</th>
                        <th className="w-10"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {parts.map((part, index) => (<tr key={index} className="border-b">
                          <td className="py-2 px-2">
                            <Input value={part.name} onChange={(e) => updatePart(index, 'name', e.target.value)} className="text-sm"/>
                          </td>
                          <td className="py-2 px-2">
                            <Input value={part.partNo} onChange={(e) => updatePart(index, 'partNo', e.target.value)} className="text-sm"/>
                          </td>
                          <td className="py-2 px-2">
                            <Input type="number" value={part.quantity} onChange={(e) => updatePart(index, 'quantity', parseInt(e.target.value))} className="text-sm w-20"/>
                          </td>
                          <td className="py-2 px-2">
                            <Input value={part.unit} onChange={(e) => updatePart(index, 'unit', e.target.value)} className="text-sm w-24"/>
                          </td>
                          <td className="py-2 px-2">
                            <Button type="button" variant="ghost" size="icon" onClick={() => removePart(index)}>
                              <Trash2 className="w-4 h-4 text-red-500"/>
                            </Button>
                          </td>
                        </tr>))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea placeholder="Enter recommendations for future maintenance..." rows={3}/>
              </CardContent>
            </Card>

            {/* Images */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Images Attached</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 transition-colors">
                  <Image className="w-10 h-10 mx-auto mb-3 text-gray-400"/>
                  <p className="text-sm text-gray-600 mb-2">
                    Upload images of the work done
                  </p>
                  <Input type="file" multiple accept="image/*" className="hidden" id="image-upload"/>
                  <Button type="button" variant="outline" className="mt-4" onClick={() => document.getElementById('image-upload')?.click()}>
                    <Upload className="w-4 h-4 mr-2"/>
                    Upload Images
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Technician Remarks */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Technician Remarks</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea placeholder="Any additional remarks..." rows={3}/>
              </CardContent>
            </Card>

            {/* Customer Sign-off */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Customer Feedback / Sign-off</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Customer Name</Label>
                  <Input placeholder="Enter customer name"/>
                </div>
                <div className="space-y-2">
                  <Label>Signature</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex items-center justify-center bg-gray-50">
                    <p className="text-gray-400 text-sm">Signature pad (draw with mouse/touch)</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" defaultValue={new Date().toISOString().split('T')[0]}/>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Report Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="submitted">Submit for Review</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="space-y-2 pt-4 border-t">
                  <Button type="submit" className="w-full bg-teal-500 hover:bg-teal-600" disabled={isSubmitting}>
                    <Save className="w-4 h-4 mr-2"/>
                    {status === 'submitted' ? 'Submit Report' : 'Save Draft'}
                  </Button>
                  <Button type="button" variant="outline" className="w-full" onClick={() => navigate('/reports')}>
                    <XCircle className="w-4 h-4 mr-2"/>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>);
}
