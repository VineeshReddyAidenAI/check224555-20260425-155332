import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [nric, setNric] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!nric.trim()) { setError('Please enter your NRIC/FIN.'); return; }
    if (!password.trim()) { setError('Please enter your password.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  const handleSingpass = () => navigate('/singpass');
  const handleForgotPassword = () => navigate('/reset-password');
  const handleCreateAccount = () => navigate('/create-account');
  const handleBack = () => navigate('/');

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left panel — login form */}
        <div
          className="flex-1 flex flex-col items-center justify-center p-[24px] md:p-[48px]"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
          }}
        >
          {/* Back button */}
          <div className="w-full max-w-[420px] mb-[16px]">
            <button
              onClick={handleBack}
              className="flex items-center gap-[8px] text-[#005eb8] text-[14px] font-medium hover:underline"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 12L6 8L10 4" stroke="#005eb8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back
            </button>
          </div>

          {/* Login Card */}
          <div
            className="w-full max-w-[420px] flex flex-col items-center gap-[28px] p-[32px] rounded-[24px]"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)',
              boxShadow: '0px 1px 4px 0px rgba(0,0,0,0.05)',
            }}
          >
            {/* Logo + heading */}
            <div className="flex flex-col items-center gap-[12px] w-full">
              <img
                src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__"
                alt="UOI Logo"
                className="w-[100px] h-[50px] object-contain"
              />
              <p className="text-[24px] md:text-[28px] font-bold leading-[1.2] text-center text-[#212121]">
                Log in with NRIC/FIN
              </p>
              <p className="text-[14px] md:text-[16px] leading-[21px] md:leading-[24px] text-center text-[#6e6e6e]">
                Enter your credentials to access your account.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="flex flex-col gap-[16px] w-full">
              {/* NRIC/FIN field */}
              <div className="flex flex-col gap-[6px] w-full">
                <label className="text-[14px] font-medium text-[#212121]">
                  NRIC / FIN
                </label>
                <input
                  type="text"
                  value={nric}
                  onChange={e => setNric(e.target.value)}
                  placeholder="e.g. S1234567A"
                  className="w-full px-[14px] py-[11px] rounded-[8px] border border-[#d0d0d0] bg-white text-[15px] text-[#212121] placeholder-[#b0b0b0] outline-none focus:border-[#005eb8] transition-colors"
                  style={{ boxShadow: '0px 1px 2px 0px rgba(0,0,0,0.04)' }}
                />
              </div>

              {/* Password field */}
              <div className="flex flex-col gap-[6px] w-full">
                <label className="text-[14px] font-medium text-[#212121]">
                  Password
                </label>
                <div className="relative w-full">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-[14px] py-[11px] pr-[44px] rounded-[8px] border border-[#d0d0d0] bg-white text-[15px] text-[#212121] placeholder-[#b0b0b0] outline-none focus:border-[#005eb8] transition-colors"
                    style={{ boxShadow: '0px 1px 2px 0px rgba(0,0,0,0.04)' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#6e6e6e] hover:text-[#212121]"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[13px] text-[#005eb8] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <p className="text-[13px] text-[#d32f2f] text-center">{error}</p>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center py-[12px] rounded-[8px] bg-[#005eb8] text-white text-[16px] font-semibold hover:bg-[#004a93] transition-colors disabled:opacity-60"
              >
                {loading ? 'Logging in...' : 'Log In'}
              </button>
            </form>

            {/* Or divider */}
            <div className="flex flex-row items-center gap-[16px] w-full">
              <div className="flex-1 h-px bg-[#212121]/20" />
              <span className="text-[14px] text-[#212121]">or</span>
              <div className="flex-1 h-px bg-[#212121]/20" />
            </div>

            {/* Singpass button */}
            <img
              src="https://s3-alpha-sig.figma.com/img/5066/4d16/b727ff45ca18ad961c6d3df8c1fcd1b3?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FjqHumJtGyZGxD-rXOUogsw~Ee7zhArPCvFgWkRj7iPylXJtIpjUblIJEcXpIrx3-yZ~InFFfJXFj0J1AEfu8FUHqPgv3QHUJhGRbc~MoPLAH7I515FGP5c6H8orlkc2IDeON6kPGJqe3TJVYUcROI7GtBfB8J~5Z~8tkHnUdAvEkGlzd7-~MJDpCW7zcbZRCGHmDVLJudLB3woye9m0NF-qCKMKLH9VIdBRLKM5vR0GqLNMkdX1fXHty5PnjsXFHGW9SgcrSZ1J~Dg2AJgwYQDlSgLAk6sqoBcqGmqBI0YnL9W4YxIT5quGUQdrmvhDg0sBJxAL7CMrx4OXyh9e0g__"
              alt="Log in with Singpass"
              className="w-[200px] h-[42px] object-contain cursor-pointer"
              onClick={handleSingpass}
            />
          </div>

          {/* Footer links */}
          <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              Don&apos;t have an account?{' '}
              <span
                className="text-[#005eb8] underline cursor-pointer"
                onClick={handleCreateAccount}
              >
                Create an account
              </span>
            </p>
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              If you&apos;re experiencing login issues, please contact us at{' '}
              <a href="mailto:help@uoi.com.sg" className="text-[#005eb8] underline">
                help@uoi.com.sg
              </a>
              .
            </p>
          </div>
        </div>

        {/* Right panel — lifestyle photo */}
        <div className="hidden md:block md:flex-1 relative">
          <img
            src="https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__"
            alt="Travel lifestyle"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="w-full flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8]">
        <p className="text-[14px] leading-[21px] text-[#ffffff]">
          Copyright &copy; 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
        </p>
        <p className="text-[14px] leading-[21px] text-right text-[#ffffff]">
          All Rights Reserved.
        </p>
      </div>
    </div>
  );
}
