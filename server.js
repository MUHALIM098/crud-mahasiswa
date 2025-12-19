const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('.'));

// Data mahasiswa
let data = [
    {id: 1, nama: 'fauzil', nim: '2231'},
    {id: 2, nama: 'kameria', nim: '2232'},
];
let id = 3;

// READ - ambil semua data 
app.get('/api', (req, res) => res.json(data));

// CREATE - tambah data baru
app.post('/api', (req, res) => {
    const d = {id: id++, ...req.body};
    data.push(d);
    res.json(d);
});

// UPDATE - edit data
app.put('/api/:id', (req,res) => {
    const i = data.findIndex(m => m.id == req.params.id);
    data[i] = {id: +req.params.id, ...req.body};
    res.json(data[i]);
});

//DELETE - hapus data
app.delete('/api/:id', (req,res) => {
    const i = data.findIndex(m => m.id ==req.params.id);
    res.json(data.splice(i, 1)[0]);
})

app.listen(4000, () => console.log('http://localhost:4000'));