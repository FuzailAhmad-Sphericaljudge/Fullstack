require('dotenv').config();
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const app = express(); app.use(express.json());
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
let students;
app.post('/students', async (req, res) => {
  const { name, age, course } = req.body;
  if (!name || !age || !course) return res.status(400).json({ error: 'name, age and course are required' });
  const result = await students.insertOne({ name, age: Number(age), course });
  res.status(201).json(await students.findOne({ _id: result.insertedId }));
});
app.get('/students', async (req, res) => res.json(await students.find().toArray()));
app.put('/students/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'Invalid ID' });
  const result = await students.findOneAndUpdate({ _id: new ObjectId(req.params.id) }, { $set: req.body }, { returnDocument: 'after' });
  if (!result) return res.status(404).json({ error: 'Student not found' });
  res.json(result);
});
app.delete('/students/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'Invalid ID' });
  const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
  if (!result.deletedCount) return res.status(404).json({ error: 'Student not found' });
  res.status(204).end();
});
async function start() { await client.connect(); students = client.db('studentDB').collection('students'); app.listen(process.env.PORT || 3000, () => console.log('API running at http://localhost:3000')); }
start().catch(error => { console.error(error); process.exit(1); });
