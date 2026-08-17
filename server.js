const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('./db'); // <-- database connection lives here

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(__dirname));

// 1. Plan Schema & Model
const planSchema = new mongoose.Schema({
  profile: {
    age: Number,
    sex: String,
    height: Number,
    weight: Number,
    activity: Number,
    goal: String,
    diet: String,
    mealsCount: Number
  },
  targetCal: Number,
  proteinG: Number,
  carbG: Number,
  fatG: Number,
  note: { type: String, default: '' },
  meals: [
    {
      slot: String,
      name: String,
      serving: String,
      cal: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
      fiber: Number
    }
  ]
}, { timestamps: true });

const Plan = mongoose.model('Plan', planSchema);

// 2. Save a generated plan
app.post('/api/plans', async (req, res) => {
  try {
    const plan = new Plan(req.body);
    await plan.save();
    res.status(201).json({ status: 'success', plan });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// 3. Get saved plans (most recent first)
app.get('/api/plans', async (req, res) => {
  try {
    const plans = await Plan.find().sort({ createdAt: -1 }).limit(20);
    res.json({ status: 'success', plans });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// 4. Update a saved plan's note (CRUD: Update)
app.put('/api/plans/:id', async (req, res) => {
  try {
    const updated = await Plan.findByIdAndUpdate(
      req.params.id,
      { note: req.body.note },
      { new: true }
    );
    if (!updated) return res.status(404).json({ status: 'error', message: 'Plan not found' });
    res.json({ status: 'success', plan: updated });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// 5. Delete a saved plan
app.delete('/api/plans/:id', async (req, res) => {
  try {
    await Plan.findByIdAndDelete(req.params.id);
    res.json({ status: 'success' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// 6. Start Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`NutriPlan server running on http://localhost:${PORT}`);
});
