import Database from 'better-sqlite3';

// Creates a local database file
const db = new Database('./portfolio.db');

console.log('Creating database and tables...');

// Creates the table with columns for Label, Category, and URL
db.exec(`
  CREATE TABLE IF NOT EXISTS photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT NOT NULL,
    category TEXT NOT NULL,
    url TEXT NOT NULL
  )
`);

const insert = db.prepare('INSERT INTO photos (label, category, url) VALUES (?, ?, ?)');

// Your test data pointing to the public folder
const seedPhotos = [
  { label: 'Acropolis', category: 'Home', url: '/images/Acropolis.jpg' },
  { label: 'Chestnut-crowned laughing thrush', category: 'Wildlife', url: '/images/Chestnut-crowned laughing thrush.jpg' },
  { label: 'Verditer Flycatcher', category: 'Wildlife', url: '/images/Verditer Flycatcher.jpg' },
  { label: 'White-collared Blackbird', category: 'Wildlife', url: '/images/White-collared Blackbird.jpg' },
  { label: 'Seven Sisters Waterfall', category: 'Wildlife', url: '/images/Seven Sisters Waterfall.jpg' }  
];

const insertMany = db.transaction((photos) => {
  for (const photo of photos) {
    insert.run(photo.label, photo.category, photo.url);
  }
});

insertMany(seedPhotos);
console.log('Database populated successfully!');