import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from '../WhatsAppButton';
import { useLocation } from 'react-router-dom';

const WA_NUMBERS = {
  '/': '5492262000001',
  '/sindical': '5492262000001',
  '/clinica-centro': '5492262000002',
  '/clinica-playa': '5492262000003',
};

const WA_MESSAGES = {
  '/': 'Hola! Quisiera obtener información del SEC Necochea.',
  '/sindical': 'Hola! Quisiera consultar sobre actividades sindicales.',
  '/clinica-centro': 'Hola! Quisiera consultar sobre turnos en Clínica Penovi Centro.',
  '/clinica-playa': 'Hola! Quisiera consultar sobre turnos en Clínica Penovi Playa.',
};

export default function Layout() {
  const { pathname } = useLocation();
  const waNumber = WA_NUMBERS[pathname] || WA_NUMBERS['/'];
  const waMessage = WA_MESSAGES[pathname] || WA_MESSAGES['/'];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton number={waNumber} message={waMessage} />
    </div>
  );
}
