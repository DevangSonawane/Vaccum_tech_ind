import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, } from '@/components/ui/dialog';
import { Phone, Mail, Plus, Search, Filter, Wrench, UserCheck, Clock, Eye, Edit, ClipboardList, } from 'lucide-react';
import { mockTechnicians } from '@/data/mockData';
import { cn } from '@/lib/utils';
const statusColors = {
    available: 'bg-emerald-100 text-emerald-700',
    on_job: 'bg-amber-100 text-amber-700',
    off_duty: 'bg-gray-100 text-gray-700',
    inactive: 'bg-red-100 text-red-700',
};
const statusLabels = {
    available: 'Available',
    on_job: 'On Job',
    off_duty: 'Off Duty',
    inactive: 'Inactive',
};
export default function TechnicianList() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [skillFilter, setSkillFilter] = useState('all');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    // Get unique skills
    const allSkills = Array.from(new Set(mockTechnicians.flatMap(t => t.skills))).sort();
    // Filter technicians
    const filteredTechnicians = mockTechnicians.filter(tech => {
        const matchesSearch = tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tech.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tech.phone.includes(searchQuery);
        const matchesStatus = statusFilter === 'all' || tech.status === statusFilter;
        const matchesSkill = skillFilter === 'all' || tech.skills.includes(skillFilter);
        return matchesSearch && matchesStatus && matchesSkill;
    });
    // Calculate stats
    const totalTechnicians = mockTechnicians.length;
    const activeToday = mockTechnicians.filter(t => t.status !== 'off_duty' && t.status !== 'inactive').length;
    const onJobNow = mockTechnicians.filter(t => t.status === 'on_job').length;
    return (<div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Technicians</p>
                <p className="text-3xl font-bold text-gray-900">{totalTechnicians}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <Wrench className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Today</p>
                <p className="text-3xl font-bold text-gray-900">{activeToday}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <UserCheck className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">On Job Right Now</p>
                <p className="text-3xl font-bold text-gray-900">{onJobNow}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-400 shadow-[0_4px_14px_rgb(0,0,0,0.15),inset_0_1px_0_rgb(255,255,255,0.25)] ring-1 ring-white/20">
                <Clock className="w-6 h-6 text-white drop-shadow-sm" />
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
            <Input placeholder="Search by name, email, phone..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="Filter by Status"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="on_job">On Job</SelectItem>
                <SelectItem value="off_duty">Off Duty</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select value={skillFilter} onValueChange={setSkillFilter}>
              <SelectTrigger className="w-40">
                <Wrench className="w-4 h-4 mr-2"/>
                <SelectValue placeholder="Filter by Skill"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Skills</SelectItem>
                {allSkills.map(skill => (<SelectItem key={skill} value={skill}>{skill}</SelectItem>))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-teal-500 hover:bg-teal-600">
              <Plus className="w-4 h-4 mr-2"/>
              Add Technician
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Technician</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input placeholder="Enter full name"/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input placeholder="Enter phone number"/>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input type="email" placeholder="Enter email address"/>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Skills</label>
                <Input placeholder="Enter skills (comma separated)"/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Joining Date</label>
                  <Input type="date"/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select defaultValue="available">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="on_job">On Job</SelectItem>
                      <SelectItem value="off_duty">Off Duty</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Emergency Contact</label>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Contact name"/>
                  <Input placeholder="Contact phone"/>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Notes</label>
                <textarea className="glass-input w-full min-h-[80px] px-4 py-2 rounded-xl text-sm text-foreground placeholder:text-muted-foreground/60 outline-none" placeholder="Additional notes..."/>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-teal-500 hover:bg-teal-600">
                  Add Technician
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Technician Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredTechnicians.map((tech) => (<Card key={tech.id} className="hover-lift">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-14 h-14 bg-teal-500">
                    <AvatarFallback className="bg-teal-500 text-white text-lg font-semibold">
                      {tech.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                    <Badge className={cn("text-xs mt-1", statusColors[tech.status])}>
                      {statusLabels[tech.status]}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400"/>
                  {tech.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4 text-gray-400"/>
                  {tech.email}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {tech.skills.map((skill) => (<Badge key={skill} variant="glass" className="text-xs">
                    {skill}
                  </Badge>))}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate(`/technicians/${tech.id}`)}>
                  <Eye className="w-4 h-4 mr-1"/>
                  View
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-4 h-4 mr-1"/>
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100" onClick={() => navigate('/jobs/create')}>
                  <ClipboardList className="w-4 h-4 mr-1"/>
                  Assign
                </Button>
              </div>
            </CardContent>
          </Card>))}
      </div>

      {filteredTechnicians.length === 0 && (<div className="text-center py-12">
          <Wrench className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
          <h3 className="text-lg font-medium text-gray-900">No technicians found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>)}
    </div>);
}
