import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { Plus, Search, Edit, Trash2, Shield, User as UserIcon, Wrench, Save, X, } from 'lucide-react';
import { mockUsers } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { useAppearance } from '@/contexts/AppearanceContext';
const roleColors = {
    super_admin: 'bg-navy-500 text-white',
    office_staff: 'bg-teal-500 text-white',
    technician: 'bg-amber-500 text-white',
};
const roleLabels = {
    super_admin: 'Admin',
    office_staff: 'Office Staff',
    technician: 'Technician',
};
export default function UserManagement() {
    const [users, setUsers] = useState(mockUsers);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const { surface, setSurface } = useAppearance();
    // Filter users
    const filteredUsers = users.filter(user => user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()));
    const toggleUserStatus = (id) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
        toast.success('User status updated');
    };
    const handleSaveUser = (e) => {
        e.preventDefault();
        setIsAddModalOpen(false);
        setEditingUser(null);
        toast.success(editingUser ? 'User updated successfully' : 'User created successfully');
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">User Management</h1>
        <Button className="bg-teal-500 hover:bg-teal-600" onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2"/>
          Add User
        </Button>
      </div>

      {/* Appearance */}
      <Card>
        <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">Appearance</p>
            <p className="text-sm text-muted-foreground mt-1">
              Choose how surfaces (cards, menus) look.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Label className="text-sm text-muted-foreground">Surface</Label>
            <Select value={surface} onValueChange={(value) => setSurface(value === 'glass' ? 'glass' : 'solid')}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="solid">Solid</SelectItem>
                <SelectItem value="glass">Glass</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
        <Input placeholder="Search users..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
      </div>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Role</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Last Login</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (<tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", roleColors[user.role].split(' ')[0])}>
                          <span className="text-white font-semibold text-sm">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm">{user.email}</td>
                    <td className="py-3 px-4">
                      <Badge className={cn("text-xs", roleColors[user.role])}>
                        {roleLabels[user.role]}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Switch checked={user.status === 'active'} onCheckedChange={() => toggleUserStatus(user.id)}/>
                        <span className={cn("text-sm", user.status === 'active' ? 'text-emerald-600' : 'text-gray-500')}>
                          {user.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" onClick={() => setEditingUser(user)}>
                          <Edit className="w-4 h-4"/>
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-500">
                          <Trash2 className="w-4 h-4"/>
                        </Button>
                      </div>
                    </td>
                  </tr>))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit User Dialog */}
      <Dialog open={isAddModalOpen || !!editingUser} onOpenChange={() => {
            setIsAddModalOpen(false);
            setEditingUser(null);
        }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveUser} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input placeholder="Enter full name" defaultValue={editingUser?.name} required/>
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input type="email" placeholder="Enter email" defaultValue={editingUser?.email} required/>
            </div>
            {!editingUser && (<div className="space-y-2">
                <Label>Password</Label>
                <Input type="password" placeholder="Enter password" required/>
              </div>)}
            <div className="space-y-2">
              <Label>Role</Label>
              <Select defaultValue={editingUser?.role || 'office_staff'}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="super_admin">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4"/>
                      Admin
                    </div>
                  </SelectItem>
                  <SelectItem value="office_staff">
                    <div className="flex items-center gap-2">
                      <UserIcon className="w-4 h-4"/>
                      Office Staff
                    </div>
                  </SelectItem>
                  <SelectItem value="technician">
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4"/>
                      Technician
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select defaultValue={editingUser?.status || 'active'}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => {
            setIsAddModalOpen(false);
            setEditingUser(null);
        }}>
                <X className="w-4 h-4 mr-2"/>
                Cancel
              </Button>
              <Button type="submit" className="bg-teal-500 hover:bg-teal-600">
                <Save className="w-4 h-4 mr-2"/>
                {editingUser ? 'Save Changes' : 'Add User'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>);
}
