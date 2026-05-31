import { useEffect, useState } from 'react';
import ErrorMessage from './ErrorMessage';
import SuccessMessage from './SuccessMessage';

function AuthForm({
  authMode,
  form,
  user,
  loading,
  error,
  info,
  onChange,
  onSubmit,
  onToggleMode,
  onSelectAuthMode,
  onContinue,
  onLogout,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isRegister = authMode === 'register';
  const isLogin = authMode === 'login';

  useEffect(() => {
    setShowPassword(false);
  }, [authMode]);

  const passwordFieldType = showPassword ? 'text' : 'password';
  const passwordLabel = 'Password';
  const passwordValue = form.password;
  const passwordFieldName = 'password';

  if (user) {
    return (
      <section className="auth-card" aria-label="Continue to tasks">
        <div className="auth-heading">
          <p className="eyebrow">Welcome back</p>
          <h2>{user.name ? `Hello, ${user.name}` : 'Ready to continue?'}</h2>
        </div>

        <p className="continue-copy">Your board is ready. Open your tasks and keep the momentum going.</p>

        <button className="primary-button" type="button" onClick={onContinue}>
          Open Tasks
        </button>
        <button className="link-button" type="button" onClick={onLogout}>
          Use another account
        </button>
      </section>
    );
  }

  return (
    <section className={`auth-card auth-card-${authMode}`} aria-label={isRegister ? 'Register' : 'Login'}>
      <div className="auth-heading">
        <p className="eyebrow">
          {isRegister ? 'Create account' : 'Welcome back'}
        </p>
        <h2>
          {isRegister ? 'Start managing tasks' : 'Welcome back'}
        </h2>
      </div>

      <form onSubmit={onSubmit}>
        {isRegister && (
          <label>
            Name
            <input
              type="text"
              value={form.name}
              onChange={(event) => onChange('name', event.target.value)}
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => onChange('email', event.target.value)}
          />
        </label>

        {(isRegister || isLogin) && (
          <label className="password-field">
            {passwordLabel}
            <div className="password-field-row">
              <input
                type={passwordFieldType}
                value={passwordValue}
                onChange={(event) => onChange(passwordFieldName, event.target.value)}
              />
              <button
                type="button"
                className="link-button password-toggle"
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>
        )}

        <ErrorMessage message={error} />
        {info && <SuccessMessage message={info} />}

        <div className="auth-button-row">
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Working...' : isRegister ? 'Create Account' : 'Login'}
          </button>

          <button className="link-button" type="button" onClick={onToggleMode}>
            {isRegister ? 'Already have an account? Login' : 'New here? Register'}
          </button>
        </div>
      </form>

    </section>
  );
}

export default AuthForm;
