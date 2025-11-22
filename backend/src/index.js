import 'dotenv/config';
import createApp from './app.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT || 5005;
const MONGO_URI = process.env.MONGO_URI;

const app = createApp();

connectDB(MONGO_URI);

app.listen(PORT, () => {
  console.log(`Server corriendo en puerto ${PORT}`);
});
