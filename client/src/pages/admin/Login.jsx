import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false,
  });
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState({ type: null, message: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (formData.username || formData.password) {
      setBanner({ type: null, message: '' });
    }
  }, [formData.username, formData.password]);

  useEffect(() => {
    if (banner.type) {
      const timer = setTimeout(() => {
        setBanner({ type: null, message: '' });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [banner]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      setBanner({ type: 'error', message: 'Please fill in all fields' });
      return;
    }

    setLoading(true);
    setBanner({ type: null, message: '' });

    try {
      const response = await authAPI.login({
        username: formData.username,
        password: formData.password,
      });

      if (response.data.success && response.data.token) {
        localStorage.setItem('token', response.data.token);
        if (formData.rememberMe) {
          localStorage.setItem('rememberUsername', formData.username);
        }
        setBanner({ type: 'success', message: '✓ Login successful! Redirecting...' });
        setTimeout(() => {
          navigate('/admin');
        }, 1200);
      } else {
        setBanner({ type: 'error', message: 'Invalid username or password' });
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      setBanner({ type: 'error', message });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setBanner({ type: 'info', message: 'Password reset link will be sent to your registered email' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Sora:wght@400;600;700&display=swap');

        * {
          font-family: 'Poppins', sans-serif;
        }

        h1, h2, h3 {
          font-family: 'Sora', sans-serif;
        }

        .login-container {
          position: relative;
          z-index: 10;
        }

        /* Background decorative elements */
        .bg-decoration {
          position: absolute;
          opacity: 0.1;
        }

        .circle-1 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, #EC4899, transparent);
          border-radius: 50%;
          top: -100px;
          right: -100px;
          animation: float 20s infinite ease-in-out;
        }

        .circle-2 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, #A855F7, transparent);
          border-radius: 50%;
          bottom: -80px;
          left: -80px;
          animation: float 25s infinite ease-in-out reverse;
        }

        .circle-3 {
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, #EC4899, transparent);
          border-radius: 50%;
          top: 50%;
          left: 10%;
          animation: float 22s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(30px) translateX(15px);
          }
        }

        /* Card animations */
        .card-appear {
          animation: slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          opacity: 0;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .input-field {
          position: relative;
          transition: all 0.3s ease;
        }

        .input-field input {
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
        }

        .input-field input:focus {
          background: rgba(255, 255, 255, 1);
          box-shadow: 0 8px 32px rgba(236, 72, 153, 0.2);
          transform: translateY(-2px);
        }

        .input-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 8px;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .icon {
          width: 18px;
          height: 18px;
        }

        /* Buttons */
        .btn-primary {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          background: linear-gradient(135deg, #EC4899 0%, #C41E3A 100%);
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(236, 72, 153, 0.35);
        }

        .btn-primary:active:not(:disabled) {
          transform: translateY(0px);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Loading spinner */
        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 0.8s linear infinite;
          margin-right: 8px;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        /* Banner animations */
        .banner-enter {
          animation: bannerSlideDown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes bannerSlideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .banner {
          border-left: 4px solid;
          backdrop-filter: blur(10px);
        }

        .banner-success {
          background: rgba(34, 197, 94, 0.1);
          border-left-color: #22c55e;
          color: #16a34a;
        }

        .banner-error {
          background: rgba(239, 68, 68, 0.1);
          border-left-color: #ef4444;
          color: #dc2626;
        }

        .banner-info {
          background: rgba(59, 130, 246, 0.1);
          border-left-color: #3b82f6;
          color: #1d4ed8;
        }

        .checkbox-container {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          user-select: none;
        }

        .checkbox-custom {
          width: 20px;
          height: 20px;
          border: 2px solid #E2E8F0;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          background: white;
        }

        .checkbox-container input[type="checkbox"]:checked + .checkbox-custom {
          background: linear-gradient(135deg, #EC4899 0%, #C41E3A 100%);
          border-color: #EC4899;
          color: white;
        }

        .checkbox-label {
          font-size: 14px;
          color: #64748b;
          cursor: pointer;
        }

        .forgot-password {
          color: #EC4899;
          text-decoration: none;
          font-weight: 600;
          font-size: 13px;
          transition: all 0.2s ease;
        }

        .forgot-password:hover {
          color: #C41E3A;
          text-decoration: underline;
        }

        .logo-area {
          text-align: center;
          margin-bottom: 32px;
          animation: slideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards 0.1s;
          opacity: 0;
        }

        .logo-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #EC4899 0%, #A855F7 100%);
          border-radius: 12px;
          margin-bottom: 16px;
          font-size: 32px;
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(226, 232, 240, 0.3), transparent);
          margin: 24px 0;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 16px;
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(226, 232, 240, 0.2);
          font-size: 12px;
        }

        .footer-link {
          color: #64748b;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: #EC4899;
        }

        .password-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #94a3b8;
          transition: color 0.2s ease;
          background: none;
          border: none;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .password-toggle:hover {
          color: #EC4899;
        }

        .input-wrapper {
          position: relative;
        }
      `}</style>

      {/* Decorative Background Circles */}
      <div className="circle-1 bg-decoration"></div>
      <div className="circle-2 bg-decoration"></div>
      <div className="circle-3 bg-decoration"></div>

      {/* Main Login Container */}
      <div className="login-container w-full max-w-md px-6">
        <div className="card-appear bg-white rounded-2xl shadow-2xl p-8 md:p-10">
          {/* Logo & Title */}
          <div className="logo-area">
            <div className="logo-icon">🚗</div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Portal</h1>
            <p className="text-sm text-slate-500 mt-2">Car Rental Management System</p>
          </div>

          {/* Banner */}
          {banner.type && (
            <div className={`banner banner-enter mb-6 p-4 rounded-lg flex items-start gap-3`}
              style={{
                background: banner.type === 'success'
                  ? 'rgba(34, 197, 94, 0.1)'
                  : banner.type === 'error'
                    ? 'rgba(239, 68, 68, 0.1)'
                    : 'rgba(59, 130, 246, 0.1)',
                borderLeftColor: banner.type === 'success'
                  ? '#22c55e'
                  : banner.type === 'error'
                    ? '#ef4444'
                    : '#3b82f6'
              }}>
              <div className="flex-shrink-0 mt-0.5">
                {banner.type === 'success' && (
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
                {banner.type === 'error' && (
                  <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                )}
                {banner.type === 'info' && (
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <p className="text-sm font-medium">{banner.message}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Field */}
            <div className="input-field">
              <label className="input-label">
                <svg className="icon" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onFocus={() => setFocusedField('username')}
                onBlur={() => setFocusedField(null)}
                required
                placeholder="Enter your username"
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-pink-500 focus:ring-0 text-slate-900 placeholder-slate-400 transition-all duration-300"
              />
            </div>

            {/* Password Field */}
            <div className="input-field">
              <label className="input-label">
                <svg className="icon" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Password
              </label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  required
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-pink-500 focus:ring-0 text-slate-900 placeholder-slate-400 transition-all duration-300 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                      <path d="M15.171 13.591l1.172 1.172a1 1 0 001.414-1.414l-14-14a1 1 0 00-1.414 1.414l2.117 2.117A9.954 9.954 0 0110 1c4.478 0 8.268 2.943 9.542 7a10.037 10.037 0 01-.9 1.9l1.172 1.172a1 1 0 001.414-1.414l-14-14z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-2">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="hidden"
                />
                <div className="checkbox-custom">
                  {formData.rememberMe && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="checkbox-label">Remember me</span>
              </label>
              <a href="#" onClick={(e) => { e.preventDefault(); handleForgotPassword(); }} className="forgot-password">
                Forgot password?
              </a>
            </div>

            {/* Divider */}
            <div className="divider"></div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 rounded-xl text-white font-semibold transition-all duration-300 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Logging in...
                </>
              ) : (
                'Login to Dashboard'
              )}
            </button>
          </form>

          {/* Footer Links */}
          <div className="footer-links">
            <a href="#" className="footer-link">Help & Support</a>
            <span className="text-slate-300">•</span>
            <a href="#" className="footer-link">Privacy Policy</a>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-400">
            Need assistance? Contact <span className="text-pink-500 font-semibold">support@rentcar.com</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;