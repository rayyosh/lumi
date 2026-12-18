import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LumiProvider } from './context/LumiContext';
import { useLumi } from './context/useLumi';
import { ToastContainer } from './components/Controls';
import { LandingLayout } from './components/LandingLayout';
import { AdminLayout } from './components/AdminLayout';

import { HomePage } from './pages/landing/HomePage';
import { AboutPage } from './pages/landing/AboutPage';
import { GalleryPage } from './pages/landing/GalleryPage';
import { TeamPage } from './pages/landing/TeamPage';
import { ContactPage } from './pages/landing/ContactPage';

import { LoginPage } from './pages/admin/LoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ChildrenPage } from './pages/admin/ChildrenPage';
import { ChildDetailPage } from './pages/admin/ChildDetailPage';
import { GroupsPage } from './pages/admin/GroupsPage';
import { PaymentsPage } from './pages/admin/PaymentsPage';
import { DebtorsPage } from './pages/admin/DebtorsPage';
import { KassaPage } from './pages/admin/KassaPage';
import { ExpensesPage } from './pages/admin/ExpensesPage';
import { WarehousePage } from './pages/admin/WarehousePage';
import { StatisticsPage } from './pages/admin/StatisticsPage';
import { MenuPage } from './pages/admin/MenuPage';
import { ActivitiesPage } from './pages/admin/ActivitiesPage';
import { StaffPage } from './pages/admin/StaffPage';
import { AttendancePage } from './pages/admin/AttendancePage';
import { TelegramBotPage } from './pages/admin/TelegramBotPage';

function RequireAdmin({ children }) {
  const { isAuthenticated } = useLumi();
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <LumiProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing Pages */}
          <Route element={<LandingLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Admin Auth */}
          <Route path="/admin/login" element={<LoginPage />} />

          {/* Protected Admin Panel */}
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminLayout />
              </RequireAdmin>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="children" element={<ChildrenPage />} />
            <Route path="children/:id" element={<ChildDetailPage />} />
            <Route path="groups" element={<GroupsPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="debtors" element={<DebtorsPage />} />
            <Route path="kassa" element={<KassaPage />} />
            <Route path="expenses" element={<ExpensesPage />} />
            <Route path="warehouse" element={<WarehousePage />} />
            <Route path="statistics" element={<StatisticsPage />} />
            <Route path="food-menu" element={<MenuPage />} />
            <Route path="activities" element={<ActivitiesPage />} />
            <Route path="staff" element={<StaffPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="telegram" element={<TelegramBotPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </LumiProvider>
  );
}
