import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'TypeScript is running!' });
});

// Start Server
app.listen(3000, () => {
  console.log(` Server operating cleanly at http://localhost:3000`);
});