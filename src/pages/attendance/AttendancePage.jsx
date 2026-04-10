import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Download, Save, ChevronLeft, ChevronRight, } from 'lucide-react';
import { mockTechnicians, mockAttendanceRecords } from '@/data/mockData';
import { cn } from '@/lib/utils';
const attendanceStatuses = [
    { value: 'present', label: 'Present', color: 'bg-emerald-500' },
    { value: 'absent', label: 'Absent', color: 'bg-red-500' },
    { value: 'half_day', label: 'Half Day', color: 'bg-amber-500' },
    { value: 'leave', label: 'Leave', color: 'bg-blue-500' },
];
export default function AttendancePage() {
    const [activeTab, setActiveTab] = useState('mark');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
    // Get attendance for selected date
    const dateAttendance = mockAttendanceRecords.filter(r => r.date === selectedDate);
    // Get all technicians with their attendance for the selected date
    const technicianAttendance = mockTechnicians.map(tech => {
        const record = dateAttendance.find(r => r.technicianId === tech.id);
        return {
            ...tech,
            attendance: record?.status || null,
            checkIn: record?.checkInTime || '',
            checkOut: record?.checkOutTime || '',
            notes: record?.notes || '',
        };
    });
    // Calculate monthly stats
    const monthRecords = mockAttendanceRecords.filter(r => r.date.startsWith(selectedMonth));
    const monthlyStats = mockTechnicians.map(tech => {
        const techRecords = monthRecords.filter(r => r.technicianId === tech.id);
        return {
            ...tech,
            present: techRecords.filter(r => r.status === 'present').length,
            absent: techRecords.filter(r => r.status === 'absent').length,
            halfDay: techRecords.filter(r => r.status === 'half_day').length,
            leave: techRecords.filter(r => r.status === 'leave').length,
        };
    });
    // Generate calendar days
    const [year, month] = selectedMonth.split('-').map(Number);
    const daysInMonth = new Date(year, month, 0).getDate();
    const firstDayOfMonth = new Date(year, month - 1, 1).getDay();
    const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Attendance Management</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2"/>
            Export CSV
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-white border">
          <TabsTrigger value="mark">Mark Attendance</TabsTrigger>
          <TabsTrigger value="monthly">Monthly View</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="mark" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Mark Attendance</CardTitle>
              <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="w-40"/>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Technician</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Check In</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Check Out</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {technicianAttendance.map((tech) => (<tr key={tech.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold text-sm">
                                {tech.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <span className="font-medium">{tech.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Select defaultValue={tech.attendance || 'present'}>
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {attendanceStatuses.map(status => (<SelectItem key={status.value} value={status.value}>
                                  <div className="flex items-center gap-2">
                                    <div className={cn("w-2 h-2 rounded-full", status.color)}/>
                                    {status.label}
                                  </div>
                                </SelectItem>))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-3 px-4">
                          <Input type="time" defaultValue={tech.checkIn} className="w-28"/>
                        </td>
                        <td className="py-3 px-4">
                          <Input type="time" defaultValue={tech.checkOut} className="w-28"/>
                        </td>
                        <td className="py-3 px-4">
                          <Input placeholder="Notes" defaultValue={tech.notes} className="w-40"/>
                        </td>
                      </tr>))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-end mt-6">
                <Button className="bg-teal-500 hover:bg-teal-600">
                  <Save className="w-4 h-4 mr-2"/>
                  Save Attendance
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Monthly Calendar</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon">
                  <ChevronLeft className="w-4 h-4"/>
                </Button>
                <Input type="month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="w-40"/>
                <Button variant="outline" size="icon">
                  <ChevronRight className="w-4 h-4"/>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 mb-6">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (<div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                    {day}
                  </div>))}
                {Array.from({ length: firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1 }).map((_, i) => (<div key={`empty-${i}`} className="aspect-square"/>))}
                {calendarDays.map(day => {
            const dateStr = `${selectedMonth}-${String(day).padStart(2, '0')}`;
            const dayRecords = mockAttendanceRecords.filter(r => r.date === dateStr);
            return (<div key={day} className="aspect-square border rounded-lg p-2 hover:bg-gray-50 cursor-pointer">
                      <p className="text-sm font-medium mb-1">{day}</p>
                      <div className="flex flex-wrap gap-0.5">
                        {dayRecords.slice(0, 4).map((record, idx) => (<div key={idx} className={cn("w-2 h-2 rounded-full", record.status === 'present' ? 'bg-emerald-500' :
                        record.status === 'absent' ? 'bg-red-500' :
                            record.status === 'half_day' ? 'bg-amber-500' :
                                'bg-blue-500')} title={`${record.technicianName}: ${record.status}`}/>))}
                        {dayRecords.length > 4 && (<span className="text-xs text-gray-400">+{dayRecords.length - 4}</span>)}
                      </div>
                    </div>);
        })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 justify-center pt-4 border-t">
                {attendanceStatuses.map(status => (<div key={status.value} className="flex items-center gap-2">
                    <div className={cn("w-3 h-3 rounded-full", status.color)}/>
                    <span className="text-sm text-gray-600">{status.label}</span>
                  </div>))}
              </div>
            </CardContent>
          </Card>

          {/* Summary Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Monthly Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Technician</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Present</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Absent</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Half Day</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Leave</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Working Days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyStats.map((tech) => (<tr key={tech.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{tech.name}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-emerald-600 font-medium">{tech.present}</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-red-600 font-medium">{tech.absent}</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-amber-600 font-medium">{tech.halfDay}</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-blue-600 font-medium">{tech.leave}</span>
                        </td>
                        <td className="py-3 px-4 text-center font-medium">
                          {tech.present + tech.halfDay * 0.5}
                        </td>
                      </tr>))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Attendance Reports</CardTitle>
              <div className="flex gap-2">
                <Input type="date" className="w-40" placeholder="From"/>
                <Input type="date" className="w-40" placeholder="To"/>
                <Button className="bg-teal-500 hover:bg-teal-600">
                  <Download className="w-4 h-4 mr-2"/>
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Technician</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Days Present</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Days Absent</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Half Days</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Leaves</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Total Working Days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyStats.map((tech) => (<tr key={tech.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{tech.name}</td>
                        <td className="py-3 px-4 text-center text-emerald-600">{tech.present}</td>
                        <td className="py-3 px-4 text-center text-red-600">{tech.absent}</td>
                        <td className="py-3 px-4 text-center text-amber-600">{tech.halfDay}</td>
                        <td className="py-3 px-4 text-center text-blue-600">{tech.leave}</td>
                        <td className="py-3 px-4 text-center font-medium">{tech.present + tech.halfDay * 0.5}</td>
                      </tr>))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>);
}
