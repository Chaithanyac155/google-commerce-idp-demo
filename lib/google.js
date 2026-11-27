import { OAuth2Client } from 'google-auth-library';
const ID = process.env.GOOGLE_CLIENT_ID || '399563022359-t6akb4reqvu9kk9pp1gqpgbafvofapn7.apps.googleusercontent.com';
const client = new OAuth2Client(ID);
export async function verifyGoogleToken(token) {
 if (!token) throw new Error('Missing Google ID token');
 const ticket = await client.verifyIdToken({ idToken: token, audience: ID });
 const p = ticket.getPayload();
 if (!p?.sub || !p.email || !p.email_verified) throw new Error('Google email is not verified');
 return { id:p.sub, email:p.email, name:p.name || p.email.split('@')[0], picture:p.picture || '', provider:'google' };
}
export async function requireUser(req,res) {
 const h=req.headers.authorization || ''; const token=h.startsWith('Bearer ')?h.slice(7):'';
 try { return await verifyGoogleToken(token); } catch { res.status(401).json({error:'Authentication required. Sign in with Google again.'}); return null; }
}
