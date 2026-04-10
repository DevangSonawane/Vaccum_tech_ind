import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/sonner';
import LoginPage from '@/pages/LoginPage';
import Dashboard from '@/pages/Dashboard';
import Layout from '@/components/Layout';
import TechnicianList from '@/pages/technicians/TechnicianList';
import TechnicianDetail from '@/pages/technicians/TechnicianDetail';
import ClientList from '@/pages/clients/ClientList';
import ClientDetail from '@/pages/clients/ClientDetail';
import JobList from '@/pages/jobs/JobList';
import JobDetail from '@/pages/jobs/JobDetail';
import CreateJob from '@/pages/jobs/CreateJob';
import ServiceReportList from '@/pages/reports/ServiceReportList';
import CreateReport from '@/pages/reports/CreateReport';
import ImageGallery from '@/pages/gallery/ImageGallery';
import QuotationList from '@/pages/quotations/QuotationList';
import CreateQuotation from '@/pages/quotations/CreateQuotation';
import AMCList from '@/pages/amc/AMCList';
import AMCDetail from '@/pages/amc/AMCDetail';
import AttendancePage from '@/pages/attendance/AttendancePage';
import NotificationsPage from '@/pages/settings/NotificationsPage';
import UserManagement from '@/pages/settings/UserManagement';
import AppearancePage from '@/pages/settings/AppearancePage';
import SearchResults from '@/pages/search/SearchResults';
import AuditLogPage from '@/pages/search/AuditLogPage';
import ReportsPage from '@/pages/reports/ReportsPage';
import ProtectedRoute from '@/components/ProtectedRoute';
function App() {
    return (<AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />}/>
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
              <Route path="/dashboard" element={<Dashboard />}/>
              <Route path="/technicians" element={<TechnicianList />}/>
              <Route path="/technicians/:id" element={<TechnicianDetail />}/>
              <Route path="/clients" element={<ClientList />}/>
              <Route path="/clients/:id" element={<ClientDetail />}/>
              <Route path="/jobs" element={<JobList />}/>
              <Route path="/jobs/create" element={<CreateJob />}/>
              <Route path="/jobs/:id" element={<JobDetail />}/>
              <Route path="/reports" element={<ServiceReportList />}/>
              <Route path="/reports/create" element={<CreateReport />}/>
              <Route path="/gallery" element={<ImageGallery />}/>
              <Route path="/quotations" element={<QuotationList />}/>
              <Route path="/quotations/create" element={<CreateQuotation />}/>
              <Route path="/amc" element={<AMCList />}/>
              <Route path="/amc/:id" element={<AMCDetail />}/>
              <Route path="/attendance" element={<AttendancePage />}/>
              <Route path="/notifications" element={<NotificationsPage />}/>
              <Route path="/settings/appearance" element={<AppearancePage />}/>
              <Route path="/settings/users" element={<UserManagement />}/>
              <Route path="/search" element={<SearchResults />}/>
              <Route path="/audit-log" element={<AuditLogPage />}/>
              <Route path="/reports/analytics" element={<ReportsPage />}/>
            </Route>
          </Route>
        </Routes>
      </Router>
      <Toaster position="bottom-right" richColors/>
    </AuthProvider>);
}
export default App;
