import express from 'express';
import cors from 'cors'
import cookieParser from 'cookie-parser';
import {auth} from './routes/auth.js';
import {contactForm} from './routes/contactForm.js';
import {inventory} from './routes/inventory.js';

const app = express()
const port = 8000
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.get('/', (req, res) => {
  return res.status(200).send('Akela-Backend is alive')
})

app.use('/auth', auth)

app.use('/contactForm', contactForm)

app.use('/inventory', inventory)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})