import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Modal from '../ui/Modal';
import ToastContainer from '../ui/Toast';
import BMICalculator from '../features/BMICalculator';
import BookingModal from '../features/BookingModal';
import { useApp } from '../../context/AppContext';

export default function Layout() {
  const { pathname } = useLocation();
  const { showBookingModal, closeBookingModal, showBMIModal, closeBMIModal } = useApp();

  // Scroll cleanly to top on route navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {showBookingModal && (
        <Modal onClose={closeBookingModal} title="Book A Free Session" maxWidth="max-w-lg">
          <BookingModal onClose={closeBookingModal} />
        </Modal>
      )}

      {showBMIModal && (
        <Modal onClose={closeBMIModal} title="BMI & Healthy Weight" maxWidth="max-w-lg">
          <BMICalculator compact />
        </Modal>
      )}

      <ToastContainer />
    </div>
  );
}
