import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/singpass" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Singpass — coming soon</p></div>} />
        <Route path="/singpass-consent" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Singpass Consent — coming soon</p></div>} />
        <Route path="/create-account" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Create Account — coming soon</p></div>} />
        <Route path="/create-account-otp" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Create Account OTP — coming soon</p></div>} />
        <Route path="/create-account-password" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Create Account Password — coming soon</p></div>} />
        <Route path="/reset-password" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Reset Password — coming soon</p></div>} />
        <Route path="/policies" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Policies — coming soon</p></div>} />
        <Route path="/policies/:policyNo" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Policy Detail — coming soon</p></div>} />
        <Route path="/claims" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Claims — coming soon</p></div>} />
        <Route path="/claims/new" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Submit Claim — coming soon</p></div>} />
        <Route path="/claims/:claimId" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Claim Detail — coming soon</p></div>} />
        <Route path="/rewards" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Rewards — coming soon</p></div>} />
        <Route path="/faq" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">FAQ — coming soon</p></div>} />
        <Route path="/settings" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Settings — coming soon</p></div>} />
        <Route path="/error" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Error — something went wrong</p></div>} />
      </Routes>
    </BrowserRouter>
  );
}
