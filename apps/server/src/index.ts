
import express from 'express';
const app = express(); app.use(express.json({limit:'1mb'}));

const store = new Map(); // id -> { iv, ct }
let maskedSum = 0; // demo

app.post('/blob/:id', (req,res)=>{ store.set(req.params.id, req.body); res.json({ok:true}); });
app.get('/blob/:id', (req,res)=>{ res.json(store.get(req.params.id) || null); });
app.post('/sum/add', (req,res)=>{ const { value, mask } = req.body; maskedSum = maskedSum + value + mask; res.json({ maskedSum }); });
app.get('/sum', (req,res)=>{ res.json({ maskedSum }); });

const PORT = process.env.PORT || 8788;
app.listen(PORT, ()=> console.log('fhe-vault server on', PORT));
