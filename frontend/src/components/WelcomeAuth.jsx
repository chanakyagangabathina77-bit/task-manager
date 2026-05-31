import { useState } from 'react';
import AuthForm from './AuthForm';
import ThemeToggle from './ThemeToggle';

const previewTasks = {
  'To do': [
    ['Design onboarding flow', 0],
    ['Write API documentation'],
    ['Set up CI/CD pipeline'],
  ],
  'In progress': [
    ['Build auth system', 60],
    ['Redesign dashboard UI', 40],
  ],
  Done: [
    ['Set up project repo'],
    ['Define task data model'],
    ['Deploy staging env'],
  ],
};

const features = [
  {
    icon: 'KB',
    tone: 'purple',
    title: 'Kanban board',
    copy: 'Three focused columns keep every task visible and moving.',
  },
  {
    icon: 'AU',
    tone: 'teal',
    title: 'Secure auth',
    copy: 'Register and sign in with your own account. Your tasks stay yours.',
  },
  {
    icon: 'MV',
    tone: 'amber',
    title: 'Quick stage moves',
    copy: 'Bump a task to the next stage in one click. No drag required.',
  },
  {
    icon: 'RS',
    tone: 'coral',
    title: 'Responsive design',
    copy: 'Works cleanly on any screen, desktop, tablet, or phone.',
  },
];

const steps = [
  ['Create your account', 'Register with your email. No credit card, no waiting, no nonsense.'],
  ['Add your first task', 'Give it a title and choose a starting stage.'],
  ['Move it through stages', 'As work progresses, shift tasks from Todo to In Progress to Done.'],
  ['Ship and repeat', 'Watch your Done column fill up. That is the whole dopamine loop.'],
];

function WelcomeAuth({
  theme,
  onThemeChange,
  onSelectAuthMode,
  onContinue,
  user,
  ...authProps
}) {
  const [showDemoStatus, setShowDemoStatus] = useState(false);

  const focusAuth = (mode) => {
    onSelectAuthMode(mode);
    requestAnimationFrame(() => {
      document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  if (showDemoStatus) {
    return (
      <main className="page landing-compact">
        <nav className="nav">
          <a className="nav-logo" href="#top" onClick={() => setShowDemoStatus(false)}>Taskboard</a>
          <div className="nav-actions">
            <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
            <button type="button" className="btn-ghost" onClick={() => setShowDemoStatus(false)}>
              Back
            </button>
            {user && <button type="button" className="btn-solid" onClick={onContinue}>Open board</button>}
          </div>
        </nav>

        <div className="landing-compact__body">
          <section className="process-page">
          <div className="process-badge">Update in process</div>
          <h1>Live demo is getting polished.</h1>
          <p>
            The demo view is being prepared. You can still create an account and use the working task board now.
          </p>
          <div className="process-loader" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-cta">
            <button type="button" className="btn-hero btn-hero-primary" onClick={() => setShowDemoStatus(false)}>
              Back to home
            </button>
            <button
              type="button"
              className="btn-hero btn-hero-secondary"
              onClick={user ? onContinue : () => {
                setShowDemoStatus(false);
                requestAnimationFrame(() => focusAuth('register'));
              }}
            >
              Create account
            </button>
          </div>
        </section>
        </div>
      </main>
    );
  }

  return (
    <main className="page landing-compact">
      <nav className="nav">
        <a className="nav-logo" href="#top">Taskboard</a>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
          {user ? (
            <button type="button" className="btn-solid" onClick={onContinue}>Open board</button>
          ) : (
            <>
              <button type="button" className="btn-ghost" onClick={() => focusAuth('login')}>Sign in</button>
              <button type="button" className="btn-solid" onClick={() => focusAuth('register')}>Get started</button>
            </>
          )}
        </div>
      </nav>

      <div className="landing-compact__body">
        <section id="top" className="hero">
        <div className="hero-eyebrow">Simple. Focused. Yours.</div>
        <h1 className="hero-title">Manage your tasks<br /><span>without the noise.</span></h1>
        <p className="hero-sub">
          A clean Kanban board that keeps your work in three clear stages: Todo, In Progress, and Done.
          No fluff. Just flow.
        </p>
        <div className="hero-cta">
          <button type="button" className="btn-hero btn-hero-primary" onClick={() => focusAuth('register')}>
              Start for free
          </button>
          <a href="#how-it-works" className="btn-hero btn-hero-secondary">See how it works</a>
        </div>
      </section>

      <div className="board-preview" aria-label="Taskboard preview">
        <div className="board-preview-bar">
          <span className="dot dot-r" />
          <span className="dot dot-y" />
          <span className="dot dot-g" />
          <span className="preview-url">taskboard.app/board</span>
        </div>
        <div className="board-cols">
          {Object.entries(previewTasks).map(([stage, tasks], columnIndex) => (
            <div className="b-col" key={stage}>
              <div className="b-col-h">
                <span className={`bul ${columnIndex === 0 ? 'bul-t' : columnIndex === 1 ? 'bul-p' : 'bul-d'}`} />
                {stage}
              </div>
              {tasks.map(([task, progress]) => (
                <div className="mini-card" key={task}>
                  <div className="mini-card-title">{task}</div>
                  <span className={`mini-card-tag ${columnIndex === 0 ? 'tag-t' : columnIndex === 1 ? 'tag-p' : 'tag-d'}`}>
                    {stage}
                  </span>
                  {progress !== undefined && (
                    <div className="mini-bar">
                      <div className="mini-fill" style={{ width: `${progress}%` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-label">Features</div>
        <div className="section-title">Everything you need,<br />nothing you don't.</div>
        <p className="section-sub">Built for developers who want clarity over complexity.</p>
        <div className="feat-grid">
          {features.map((feature) => (
            <article className="feat-card" key={feature.title}>
              <div className={`feat-icon fi-${feature.tone}`}>{feature.icon}</div>
              <div className="feat-name">{feature.title}</div>
              <div className="feat-desc">{feature.copy}</div>
            </article>
          ))}
        </div>
        <div className="stats-row">
          <div className="stat-card"><div className="stat-num">3</div><div className="stat-label">Task stages</div></div>
          <div className="stat-card"><div className="stat-num">0</div><div className="stat-label">Setup steps</div></div>
          <div className="stat-card"><div className="stat-num">100%</div><div className="stat-label">Free to use</div></div>
        </div>
      </section>

      <section id="how-it-works" className="section section-tight">
        <div className="section-label">How it works</div>
        <div className="section-title">Up and running<br />in seconds.</div>
        <div className="steps-list">
          {steps.map(([title, copy], index) => (
            <div className="step" key={title}>
              <div className="step-num">{index + 1}</div>
              <div>
                <div className="step-title">{title}</div>
                <div className="step-desc">{copy}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-block">
        <div className="cta-title">Ready to get organized?</div>
        <p className="cta-sub">Join developers who manage their work with Taskboard.<br />Free forever. No account required to explore.</p>
        <div className="cta-btns">
          <button type="button" className="btn-cta-p" onClick={() => focusAuth('register')}>Create free account</button>
          <button type="button" className="btn-cta-s" onClick={() => setShowDemoStatus(true)}>View live demo</button>
        </div>
      </div>

      <section id="auth-section" className="auth-section">
        <AuthForm user={user} onContinue={onContinue} onSelectAuthMode={onSelectAuthMode} {...authProps} />
      </section>

      <footer className="footer">
        <div className="footer-logo">Taskboard</div>
        <div className="footer-note">Built with care &middot; Free & open</div>
      </footer>
      </div>
    </main>
  );
}

export default WelcomeAuth;
