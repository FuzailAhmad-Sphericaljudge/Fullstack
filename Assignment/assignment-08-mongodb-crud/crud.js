const { MongoClient } = require('mongodb');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const students = client.db('studentDB').collection('students');
    await students.deleteMany({});
    const inserted = await students.insertMany([
      { name: 'Aarav', age: 19, course: 'CSE' }, { name: 'Diya', age: 21, course: 'IT' },
      { name: 'Kabir', age: 22, course: 'ECE' }, { name: 'Meera', age: 20, course: 'CSE' },
      { name: 'Rohan', age: 23, course: 'ME' }
    ]);
    console.log('Inserted:', inserted.insertedCount);
    console.log('Older than 20:', await students.find({ age: { $gt: 20 } }).toArray());
    await students.updateOne({ name: 'Aarav' }, { $set: { age: 21 } });
    await students.deleteOne({ name: 'Meera' });
    console.log('Final records:', await students.find().toArray());
  } finally { await client.close(); }
}
main().catch(error => { console.error(error); process.exit(1); });
