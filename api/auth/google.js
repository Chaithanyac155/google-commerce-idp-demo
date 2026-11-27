import { verifyGoogleToken } from '../../lib/google.js';
export default async function handler(req,res) {
 if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
 try { const user=await verifyGoogleToken(req.body?.credential); return res.status(200).json({authenticated:true,user,customer:{customerId:'CUS-'+user.id.slice(-8).toUpperCase(),email:user.email,identityProvider:'google'}}); }
 catch(e) { return res.status(401).json({error:'Google token verification failed',detail:e.message}); }
}
