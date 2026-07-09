
import * as dotenv from 'dotenv';
import app from './app.ts';

dotenv.config(); //for access .env

const PORT = process.env.PORT || 3000; // get  port from .env


app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
