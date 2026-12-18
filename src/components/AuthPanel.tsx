import { useState, type FormEvent } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function AuthPanel({onClose}:{onClose:()=>void}){
  const {user,signInWithGoogle,signInWithEmail}=useAuth();
  const [email,setEmail]=useState('');const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [sent,setSent]=useState(false);
  const google=async()=>{setBusy(true);setError('');const result=await signInWithGoogle();setBusy(false);if(result.error)setError(result.error+' Google sign-in may still need its OAuth client configured in Supabase.');};
  const submit=async(event:FormEvent)=>{event.preventDefault();setBusy(true);setError('');setSent(false);const result=await signInWithEmail(email.trim());setBusy(false);if(result.error)setError(result.error);else setSent(true);};
  return <section className="auth-panel"><div className="auth-panel-head"><div><span className="eyebrow">AQUARIUM ADVENTURES ACCOUNT</span><h2>{user?'You are signed in':'Sign in to continue'}</h2></div><button className="auth-close" onClick={onClose} aria-label="Close sign in"><X size={19}/></button></div>
    {user?<><p>Signed in as {user.email||'your account'}. AI-assisted features can now request an authenticated session.</p><button className="primary-button" onClick={onClose}>Continue <Sparkles size={15}/></button></>:<>
      <p>Sign in to use AI-assisted search, research and diagnostic tools. Public catalogue browsing remains available without an account.</p>
      <button className="secondary-button" onClick={()=>void google()} disabled={busy}>Continue with Google</button>
      <div className="auth-divider">OR USE EMAIL</div>
      <form onSubmit={submit}><label>Email address<input type="email" autoComplete="email" required value={email} onChange={event=>setEmail(event.target.value)} placeholder="you@example.com"/></label><button className="primary-button" type="submit" disabled={busy||!email.trim()}>{busy?'Please wait…':'Email me a sign-in link'}</button></form>
      {sent&&<div className="auth-success" role="status">If email sign-in is enabled, a secure link has been sent. Open it on this device to finish signing in.</div>}
      {error&&<div className="auth-error" role="alert">{error}</div>}
      <p className="auth-footnote">Google sign-in requires a Google OAuth client to be configured by the project owner. Email delivery may require custom SMTP before public launch.</p>
    </>}
  </section>;
}
