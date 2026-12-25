import express from 'express';
import type { Request, Response } from 'express';

// Middleware to parse JSON
const app = express();

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!');
});


app.get('/healthz', (req: Request, res: Response) => {
    res.status(200).send('OK');
});

const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
