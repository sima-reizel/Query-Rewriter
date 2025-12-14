import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import searchRoutes from './routes/search.routes.js';
import settingsRoutes from './routes/settings.routes.js';

const app = express();

dotenv.config();
const PORT = process.env.PORT || 3001;



app.use(cors());
app.use(express.json());

app.use('/search', searchRoutes);
app.use('/api/settings', settingsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
