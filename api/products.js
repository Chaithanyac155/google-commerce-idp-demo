const products=[
{id:'NS-001',name:'Everyday Backpack',category:'Accessories',price:3499,emoji:'🎒',tone:'sand',description:'A clean, durable carry for work and weekends.'},
{id:'NS-002',name:'Studio Headphones',category:'Electronics',price:5999,emoji:'🎧',tone:'lavender',description:'Immersive sound, all-day comfort.'},
{id:'NS-003',name:'Ceramic Travel Mug',category:'Lifestyle',price:899,emoji:'☕',tone:'mint',description:'Your daily coffee companion.'},
{id:'NS-004',name:'Minimal Desk Lamp',category:'Home',price:2499,emoji:'💡',tone:'peach',description:'Warm light for focused spaces.'},
{id:'NS-005',name:'Runner Sneakers',category:'Footwear',price:4299,emoji:'👟',tone:'blue',description:'Lightweight everyday movement.'},
{id:'NS-006',name:'Smart Watch',category:'Electronics',price:7999,emoji:'⌚',tone:'pink',description:'A little more insight in every day.'}];
export default function handler(req,res){if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});res.status(200).json({products,currency:'INR'});}
