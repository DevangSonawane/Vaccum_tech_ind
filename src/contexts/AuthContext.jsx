import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockUsers } from '@/data/mockData';
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const login = useCallback(async (email, password) => {
        // Mock authentication - in real app, this would be an API call
        const foundUser = mockUsers.find(u => u.email === email);
        if (foundUser && password === 'password') {
            setUser(foundUser);
            return true;
        }
        return false;
    }, []);
    const logout = useCallback(() => {
        setUser(null);
    }, []);
    const hasRole = useCallback((roles) => {
        if (!user)
            return false;
        return roles.includes(user.role);
    }, [user]);
    const canAccess = useCallback((module) => {
        if (!user)
            return false;
        const role = user.role;
        // Super Admin has access to everything
        if (role === 'super_admin')
            return true;
        // Office Staff permissions
        if (role === 'office_staff') {
            const allowedModules = [
                'dashboard',
                'technicians',
                'clients',
                'jobs',
                'reports',
                'gallery',
                'quotations',
                'amc',
                'notifications',
                'search',
                'audit-log',
            ];
            return allowedModules.includes(module);
        }
        // Technician permissions (read-only for web)
        if (role === 'technician') {
            const allowedModules = [
                'dashboard',
                'jobs',
                'reports',
                'gallery',
            ];
            return allowedModules.includes(module);
        }
        return false;
    }, [user]);
    return (<AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            login,
            logout,
            hasRole,
            canAccess,
        }}>
      {children}
    </AuthContext.Provider>);
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
