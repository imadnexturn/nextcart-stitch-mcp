import { initDb } from './db.js';
import app from './app.js';

const port = process.env.PORT || 5000;

// Start Server and Init DB
initDb().then(() => {
    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    });
}).catch(err => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
});
