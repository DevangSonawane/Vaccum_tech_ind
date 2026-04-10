import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { ArrowLeft, Plus, Trash2, Save, Send, Download, Printer, XCircle, } from 'lucide-react';
import { mockClients } from '@/data/mockData';
import { toast } from 'sonner';
export default function CreateQuotation() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedClient, setSelectedClient] = useState('');
    const [items, setItems] = useState([
        { srNo: 1, description: '', hsnCode: '', quantity: 1, unit: 'pcs', rate: 0, gstPercent: 18 }
    ]);
    const selectedClientData = mockClients.find(c => c.id === selectedClient);
    const addItem = () => {
        setItems([...items, {
                srNo: items.length + 1,
                description: '',
                hsnCode: '',
                quantity: 1,
                unit: 'pcs',
                rate: 0,
                gstPercent: 18
            }]);
    };
    const removeItem = (index) => {
        setItems(items.filter((_, i) => i !== index));
    };
    const updateItem = (index, field, value) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        setItems(newItems);
    };
    const calculateAmount = (item) => {
        return item.quantity * item.rate;
    };
    const subtotal = items.reduce((sum, item) => sum + calculateAmount(item), 0);
    const totalGST = items.reduce((sum, item) => sum + (calculateAmount(item) * item.gstPercent / 100), 0);
    const total = subtotal + totalGST;
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success('Quotation created successfully!');
        navigate('/quotations');
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/quotations')}>
            <ArrowLeft className="w-4 h-4"/>
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Create Quotation</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Printer className="w-4 h-4 mr-2"/>
            Print
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2"/>
            Download PDF
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Quotation Document */}
        <Card className="border-2">
          <CardContent className="p-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 pb-6 border-b">
              <div>
                <div className="w-20 h-20 bg-navy-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-2xl">VDT</span>
                </div>
                <h2 className="text-2xl font-bold text-navy-600">VDT India</h2>
                <p className="text-gray-500">Vacuum Drying Technology India LLP</p>
                <p className="text-sm text-gray-400 mt-2">
                  Mumbai, Maharashtra, India<br />
                  GSTIN: 27AABCV1234A1Z5
                </p>
              </div>
              <div className="text-right">
                <h3 className="text-xl font-bold text-gray-900">QUOTATION</h3>
                <p className="font-mono text-lg mt-2">QT-2026-024</p>
                <div className="mt-4 space-y-1 text-sm">
                  <div className="flex justify-between gap-8">
                    <span className="text-gray-500">Date:</span>
                    <span>{new Date().toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span className="text-gray-500">Valid Until:</span>
                    <Input type="date" className="w-32 h-6 text-xs"/>
                  </div>
                </div>
              </div>
            </div>

            {/* Bill To */}
            <div className="py-6 border-b">
              <h4 className="text-sm font-semibold text-gray-500 uppercase mb-3">Bill To</h4>
              <div className="space-y-2">
                <Select value={selectedClient} onValueChange={setSelectedClient}>
                  <SelectTrigger className="w-full max-w-md">
                    <SelectValue placeholder="Select client"/>
                  </SelectTrigger>
                  <SelectContent>
                    {mockClients.map(client => (<SelectItem key={client.id} value={client.id}>
                        {client.companyName}
                      </SelectItem>))}
                  </SelectContent>
                </Select>
                
                {selectedClientData && (<div className="p-4 bg-gray-50 rounded-lg mt-3">
                    <p className="font-semibold">{selectedClientData.companyName}</p>
                    <p className="text-sm text-gray-600">
                      {selectedClientData.address.street}<br />
                      {selectedClientData.address.city}, {selectedClientData.address.state} - {selectedClientData.address.pin}
                    </p>
                    {selectedClientData.gstin && (<p className="text-sm text-gray-600 mt-1">GSTIN: {selectedClientData.gstin}</p>)}
                  </div>)}
              </div>
            </div>

            {/* Line Items */}
            <div className="py-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-gray-500 uppercase">Line Items</h4>
                <Button type="button" variant="outline" size="sm" onClick={addItem}>
                  <Plus className="w-4 h-4 mr-1"/>
                  Add Row
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left py-2 px-2 text-xs font-medium w-10">Sr.</th>
                      <th className="text-left py-2 px-2 text-xs font-medium">Description</th>
                      <th className="text-left py-2 px-2 text-xs font-medium w-24">HSN</th>
                      <th className="text-left py-2 px-2 text-xs font-medium w-20">Qty</th>
                      <th className="text-left py-2 px-2 text-xs font-medium w-20">Unit</th>
                      <th className="text-left py-2 px-2 text-xs font-medium w-28">Rate (₹)</th>
                      <th className="text-left py-2 px-2 text-xs font-medium w-20">GST%</th>
                      <th className="text-left py-2 px-2 text-xs font-medium w-28">Amount (₹)</th>
                      <th className="w-10"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, index) => (<tr key={index} className="border-b">
                        <td className="py-2 px-2 text-sm">{item.srNo}</td>
                        <td className="py-2 px-2">
                          <Input value={item.description} onChange={(e) => updateItem(index, 'description', e.target.value)} placeholder="Item description" className="text-sm"/>
                        </td>
                        <td className="py-2 px-2">
                          <Input value={item.hsnCode} onChange={(e) => updateItem(index, 'hsnCode', e.target.value)} className="text-sm"/>
                        </td>
                        <td className="py-2 px-2">
                          <Input type="number" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value))} className="text-sm"/>
                        </td>
                        <td className="py-2 px-2">
                          <Input value={item.unit} onChange={(e) => updateItem(index, 'unit', e.target.value)} className="text-sm"/>
                        </td>
                        <td className="py-2 px-2">
                          <Input type="number" value={item.rate} onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value))} className="text-sm"/>
                        </td>
                        <td className="py-2 px-2">
                          <Input type="number" value={item.gstPercent} onChange={(e) => updateItem(index, 'gstPercent', parseFloat(e.target.value))} className="text-sm"/>
                        </td>
                        <td className="py-2 px-2 text-sm font-medium">
                          ₹{calculateAmount(item).toLocaleString('en-IN')}
                        </td>
                        <td className="py-2 px-2">
                          <Button type="button" variant="ghost" size="icon" onClick={() => removeItem(index)}>
                            <Trash2 className="w-4 h-4 text-red-500"/>
                          </Button>
                        </td>
                      </tr>))}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="flex justify-end mt-6">
                <div className="w-72 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">CGST:</span>
                    <span className="font-medium">₹{(totalGST / 2).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">SGST:</span>
                    <span className="font-medium">₹{(totalGST / 2).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total:</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="py-6 border-t space-y-4">
              <div>
                <Label>Terms & Conditions</Label>
                <Textarea defaultValue="1. Payment terms: 50% advance, 50% on completion.
2. Validity: 30 days from date of quotation.
3. Warranty: 6 months on parts and labor." rows={4}/>
              </div>
              <div>
                <Label>Payment Terms</Label>
                <Textarea defaultValue="50% advance, 50% on completion" rows={2}/>
              </div>
              <div>
                <Label>Notes / Remarks</Label>
                <Textarea placeholder="Additional notes..." rows={2}/>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => navigate('/quotations')}>
            <XCircle className="w-4 h-4 mr-2"/>
            Cancel
          </Button>
          <Button type="submit" variant="outline">
            <Save className="w-4 h-4 mr-2"/>
            Save Draft
          </Button>
          <Button type="submit" className="bg-teal-500 hover:bg-teal-600">
            <Send className="w-4 h-4 mr-2"/>
            Send to Client
          </Button>
        </div>
      </form>
    </div>);
}
