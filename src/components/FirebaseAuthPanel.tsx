import { useEffect, useMemo, useState } from 'react';
import {
  EmailAuthProvider,
  linkWithCredential,
  onAuthStateChanged,
  PhoneAuthProvider,
  RecaptchaVerifier,
  signInAnonymously,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithCredential,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
  type User,
} from 'firebase/auth';
import { Github, Globe2, KeyRound, LogIn, Mail, Phone, ShieldCheck, UserPlus, X } from 'lucide-react';
import { authProviders, firebaseAuth, firebaseConfigured, type AuthProviderId } from '../firebase';

type AuthMode = 'signin' | 'signup';

const providerLabels: Record<AuthProviderId, string> = {
  google: 'Google',
  github: 'GitHub',
  facebook: 'Facebook',
  twitter: 'X / Twitter',
  microsoft: 'Microsoft',
  apple: 'Apple',
};

function readableAuthError(error: unknown) {
  const code = typeof error === 'object' && error && 'code' in error ? String((error as { code?: string }).code) : '';
  const messages: Record<string, string> = {
    'auth/invalid-credential': 'The email or password is incorrect.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/missing-password': 'Enter your password.',
    'auth/weak-password': 'Use a password with at least 6 characters.',
    'auth/email-already-in-use': 'This email already has an account. Switch to Sign in.',
    'auth/operation-not-allowed': 'Email authentication is not enabled in Firebase Console yet.',
    'auth/popup-blocked': 'Your browser blocked the sign-in popup. Allow popups and try again.',
    'auth/popup-closed-by-user': 'The sign-in window was closed before completion.',
    'auth/unauthorized-domain': 'Add gta-sa-full.web.app to Firebase Authentication authorized domains.',
    'auth/network-request-failed': 'Network connection failed. Check your connection and retry.',
    'auth/too-many-requests': 'Too many attempts. Wait a moment before trying again.',
  };
  return messages[code] || (error instanceof Error ? error.message : 'Authentication failed. Check the Firebase provider settings.');
}

export function FirebaseAuthPanel() {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!firebaseAuth) return undefined;
    return onAuthStateChanged(firebaseAuth, setUser);
  }, []);

  const initials = useMemo(() => {
    const source = user?.displayName || user?.email || 'CJ';
    return source.slice(0, 2).toUpperCase();
  }, [user]);

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setMessage('');
    try {
      await action();
      setMessage('Identity verified. Your progress is now synced to this account.');
    } catch (error) {
      setMessage(readableAuthError(error));
    } finally {
      setBusy(false);
    }
  };

  const handleEmail = () => run(async () => {
    if (!firebaseAuth) throw new Error('Firebase Auth is not configured for this deployment.');
    if (!email.trim()) throw new Error('Enter your email address.');
    if (password.length < 6) throw new Error('Use a password with at least 6 characters.');
    if (mode === 'signup') {
      const result = await createUserWithEmailAndPassword(firebaseAuth, email, password);
      if (displayName.trim()) await updateProfile(result.user, { displayName: displayName.trim() });
    } else {
      await signInWithEmailAndPassword(firebaseAuth, email, password);
    }
  });

  const handleProvider = (providerId: AuthProviderId) => run(async () => {
    if (!firebaseAuth) throw new Error('Firebase Auth is not configured for this deployment.');
    await signInWithPopup(firebaseAuth, authProviders[providerId]);
  });

  const handlePhoneStart = () => run(async () => {
    if (!firebaseAuth) throw new Error('Firebase Auth is not configured for this deployment.');
    const verifier = new RecaptchaVerifier(firebaseAuth, 'firebase-recaptcha', { size: 'invisible' });
    const id = await new PhoneAuthProvider(firebaseAuth).verifyPhoneNumber(phoneNumber, verifier);
    setVerificationId(id);
    setMessage('Verification code sent. Enter it below.');
  });

  const handlePhoneFinish = () => run(async () => {
    if (!firebaseAuth || !verificationId) throw new Error('Start phone verification first.');
    await signInWithCredential(firebaseAuth, PhoneAuthProvider.credential(verificationId, verificationCode));
  });

  const handleAnonymous = () => run(async () => {
    if (!firebaseAuth) throw new Error('Firebase Auth is not configured for this deployment.');
    await signInAnonymously(firebaseAuth);
  });

  const linkEmail = () => run(async () => {
    if (!firebaseAuth?.currentUser) throw new Error('Sign in first, then link an email identity.');
    await linkWithCredential(firebaseAuth.currentUser, EmailAuthProvider.credential(email, password));
  });

  return (
    <>
      <button
        type="button"
        className="auth-orb"
        onClick={() => setOpen(true)}
        aria-label={user ? 'Open account panel' : 'Open authentication panel'}
      >
        {user ? initials : <ShieldCheck size={17} />}
      </button>

      {open && (
        <div className="auth-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <section className="auth-panel glass-card" role="dialog" aria-modal="true" aria-label="Firebase authentication" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="icon-button auth-close" onClick={() => setOpen(false)} aria-label="Close authentication panel"><X size={18} /></button>
            <div className="auth-panel-glow" />
            <div className="auth-kicker"><ShieldCheck size={14} /> LOS SANTOS IDENTITY NETWORK</div>
            <h2 className="font-gta-heading text-3xl text-white">{user ? 'PROFILE LINKED' : 'ENTER THE NETWORK'}</h2>
            <p className="mt-2 text-sm text-slate-400">Firebase Auth gives the compendium a secure identity layer for synced mission progress.</p>

            {!firebaseConfigured && <div className="auth-warning">Add the Firebase web configuration variables to enable live authentication on this deployment.</div>}

            {user ? (
              <div className="auth-user-card">
                <div className="auth-avatar">{initials}</div>
                <div><strong>{user.displayName || 'Anonymous operative'}</strong><span>{user.email || 'Anonymous account'}</span></div>
                <button type="button" className="gta-button secondary" onClick={() => run(() => signOut(firebaseAuth!))}>Sign out</button>
              </div>
            ) : (
              <>
                <div className="auth-mode-tabs"><button type="button" className={mode === 'signin' ? 'active' : ''} onClick={() => setMode('signin')}>Sign in</button><button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Create account</button></div>
                <div className="auth-grid">
                  {mode === 'signup' && <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Operative name" />}
                  <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Email address" />
                  <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" />
                </div>
                <button type="button" className="gta-button primary w-full" disabled={busy || !firebaseConfigured} onClick={handleEmail}>{mode === 'signin' ? <LogIn size={16} /> : <UserPlus size={16} />}{mode === 'signin' ? 'Sign in with email' : 'Create email account'}</button>
                <div className="auth-divider"><span>or deploy with</span></div>
                <div className="provider-grid">
                  {(Object.keys(authProviders) as AuthProviderId[]).map((providerId) => <button key={providerId} type="button" className="provider-button" disabled={busy || !firebaseConfigured} onClick={() => handleProvider(providerId)}><Globe2 size={15} />{providerLabels[providerId]}</button>)}
                </div>
                <div className="auth-phone-row"><input value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} placeholder="+1 555 123 4567" /><button type="button" className="provider-button" disabled={busy || !firebaseConfigured} onClick={handlePhoneStart}><Phone size={15} />SMS</button></div>
                {verificationId && <div className="auth-phone-row"><input value={verificationCode} onChange={(event) => setVerificationCode(event.target.value)} placeholder="SMS verification code" /><button type="button" className="provider-button" disabled={busy} onClick={handlePhoneFinish}><KeyRound size={15} />Verify</button></div>}
                <button type="button" className="provider-button anonymous-button" disabled={busy || !firebaseConfigured} onClick={handleAnonymous}><Mail size={15} />Continue anonymously</button>
                {user?.isAnonymous && <button type="button" className="provider-button" disabled={busy} onClick={linkEmail}><Mail size={15} />Link this profile to email</button>}
                <div id="firebase-recaptcha" />
              </>
            )}
            {message && <p className="auth-message" role="status">{message}</p>}
          </section>
        </div>
      )}
    </>
  );
}
