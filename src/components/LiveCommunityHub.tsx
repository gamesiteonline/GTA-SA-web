import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { addDoc, collection, doc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, Timestamp, where } from 'firebase/firestore';
import { Bell, MessageSquareText, Radio, Users } from 'lucide-react';
import { firebaseAuth, firebaseDb } from '../firebase';

type News = { id: string; title: string; body: string; createdAt?: Timestamp; imageUrl?: string };
type Notice = { id: string; title: string; body: string; createdAt?: Timestamp };

export function LiveCommunityHub() {
  const [news, setNews] = useState<News[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    if (!firebaseDb) return;
    const newsUnsub = onSnapshot(query(collection(firebaseDb, 'news'), where('published', '==', true), orderBy('createdAt', 'desc'), limit(6)), snap => setNews(snap.docs.map(item => ({ id: item.id, ...item.data() } as News))));
    return () => newsUnsub();
  }, []);
  useEffect(() => {
    if (!firebaseAuth) return;
    return onAuthStateChanged(firebaseAuth, current => setUser(current));
  }, []);
  useEffect(() => {
    if (!firebaseDb || !user) return;
    const presenceRef = doc(firebaseDb, 'presence', user.uid);
    const update = () => setDoc(presenceRef, { email: user.email, displayName: user.displayName || user.email?.split('@')[0], online: true, currentPath: window.location.pathname, lastSeen: serverTimestamp() }, { merge: true });
    update();
    const interval = window.setInterval(update, 30000);
    const onVisibility = () => setDoc(presenceRef, { online: document.visibilityState === 'visible', lastSeen: serverTimestamp() }, { merge: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => { window.clearInterval(interval); document.removeEventListener('visibilitychange', onVisibility); void setDoc(presenceRef, { online: false, lastSeen: serverTimestamp() }, { merge: true }); };
  }, [user]);
  useEffect(() => {
    if (!firebaseDb || !user?.email) return;
    const noticesQuery = query(collection(firebaseDb, 'notifications'), where('recipientEmail', 'in', [user.email.toLowerCase(), '*']), orderBy('createdAt', 'desc'), limit(8));
    return onSnapshot(noticesQuery, snap => setNotices(snap.docs.map(item => ({ id: item.id, ...item.data() } as Notice))));
  }, [user]);
  return <section className="community-hub"><div className="community-heading"><div><div className="eyebrow">LIVE COMMUNITY NETWORK</div><h2>GTA SA Dispatch</h2></div><div className="hub-status"><Radio size={16} /> Firebase realtime</div></div><div className="community-grid"><div className="dispatch-card"><div className="dispatch-label"><MessageSquareText size={15} /> Latest news</div>{news.length ? news.map(item => <article key={item.id}><h3>{item.title}</h3><p>{item.body}</p></article>) : <p className="muted">New intelligence will appear here when published from the Control Panel.</p>}</div><div className="dispatch-card"><div className="dispatch-label"><Bell size={15} /> Your notifications</div>{user ? notices.length ? notices.map(item => <article key={item.id}><h3>{item.title}</h3><p>{item.body}</p></article>) : <p className="muted">No new messages.</p> : <p className="muted">Sign in to receive targeted messages from the operations desk.</p>}</div><div className="dispatch-mini"><Users size={18} /><span><b>{user ? 'Presence active' : 'Guest mode'}</b><small>{user ? 'Your online status is shared with the control panel.' : 'Sign in to sync progress and receive alerts.'}</small></span></div></div></section>;
}
