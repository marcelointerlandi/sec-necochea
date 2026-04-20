import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Sindical from './pages/Sindical';
import ClinicaCentro from './pages/ClinicaCentro';
import ClinicaPlaya from './pages/ClinicaPlaya';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminActividades from './pages/admin/Actividades';
import AdminProfesionales from './pages/admin/Profesionales';
import AdminPracticas from './pages/admin/Practicas';
import AdminClinicas from './pages/admin/Clinicas';
import AdminEspecialidades from './pages/admin/Especialidades';
import AdminGaleria from './pages/admin/Galeria';
import AdminBeneficios from './pages/admin/Beneficios';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute, { SuperAdminRoute } from './components/admin/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Routes>
        {/* Sitio público */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sindical" element={<Sindical />} />
          <Route path="/clinica-centro" element={<ClinicaCentro />} />
          <Route path="/clinica-playa" element={<ClinicaPlaya />} />
        </Route>

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="actividades" element={<AdminActividades />} />
          <Route path="galeria" element={<AdminGaleria />} />
          <Route path="beneficios" element={<AdminBeneficios />} />
          <Route path="profesionales" element={<SuperAdminRoute><AdminProfesionales /></SuperAdminRoute>} />
          <Route path="practicas" element={<SuperAdminRoute><AdminPracticas /></SuperAdminRoute>} />
          <Route path="clinicas" element={<SuperAdminRoute><AdminClinicas /></SuperAdminRoute>} />
          <Route path="especialidades" element={<SuperAdminRoute><AdminEspecialidades /></SuperAdminRoute>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
