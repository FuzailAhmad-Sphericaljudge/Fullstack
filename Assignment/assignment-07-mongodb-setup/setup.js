const { MongoClient } = require('mongodb');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db('studentDB');
    await db.createCollection('students').catch(e => { if (e.codeName !== 'NamespaceExists') throw e; });
    console.log('Database studentDB and collection students are ready.');
  } finally { await client.close(); }
}
main().catch(error => { console.error(error); process.exit(1); });
