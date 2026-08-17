const FOODS = {
  breakfast: [
    {name:"Vegetable poha with peanuts", serving:"1 bowl (~200g)", diet:["veg","vegan"], cal:320, protein:8, carbs:52, fat:10, fiber:5},
    {name:"Plain moong dal chilla (2) with curd", serving:"2 chillas + 1 katori curd", diet:["veg"], cal:340, protein:18, carbs:38, fat:11, fiber:6},
    {name:"Idli (3) with sambar & coconut chutney", serving:"3 idlis + 1 bowl sambar", diet:["veg","vegan"], cal:360, protein:12, carbs:60, fat:8, fiber:6},
    {name:"Besan cheela with mint chutney", serving:"2 cheelas", diet:["veg","vegan","jain"], cal:330, protein:14, carbs:36, fat:13, fiber:5},
    {name:"Masala oats upma with vegetables", serving:"1 bowl (~220g)", diet:["veg","vegan"], cal:310, protein:10, carbs:48, fat:9, fiber:6},
    {name:"Paneer paratha (1) with curd", serving:"1 paratha + 1 katori curd", diet:["veg"], cal:400, protein:16, carbs:44, fat:18, fiber:4},
    {name:"Egg bhurji (2 eggs) with roti", serving:"2 eggs + 1 roti", diet:["nonveg"], cal:360, protein:22, carbs:26, fat:18, fiber:3},
    {name:"Sprouts & vegetable upma (no onion-garlic)", serving:"1 bowl (~220g)", diet:["veg","vegan","jain"], cal:300, protein:11, carbs:46, fat:8, fiber:7},
  ],
  lunch: [
    {name:"Rajma with steamed rice", serving:"1 katori rajma + 1 bowl rice", diet:["veg","vegan"], cal:540, protein:20, carbs:80, fat:11, fiber:14},
    {name:"Paneer tikka with jeera rice", serving:"6-7 paneer cubes + 1 bowl rice", diet:["veg"], cal:560, protein:26, carbs:58, fat:22, fiber:5},
    {name:"Chole with bhature (1) — lighter portion", serving:"1 katori chole + 1 small bhatura", diet:["veg","vegan"], cal:580, protein:18, carbs:74, fat:22, fiber:11},
    {name:"Sambar rice with vegetable poriyal", serving:"1 bowl sambar rice + poriyal", diet:["veg","vegan","jain"], cal:500, protein:15, carbs:82, fat:10, fiber:10},
    {name:"Butter chicken with 2 rotis", serving:"1 katori curry + 2 rotis", diet:["nonveg"], cal:620, protein:38, carbs:48, fat:28, fiber:5},
    {name:"Fish curry (Bengali style) with rice", serving:"1 piece fish + 1 bowl rice", diet:["nonveg"], cal:520, protein:34, carbs:56, fat:14, fiber:3},
    {name:"Dal tadka, roti (2) & mixed veg sabzi", serving:"1 katori dal + 2 rotis + sabzi", diet:["veg","vegan"], cal:520, protein:20, carbs:72, fat:12, fiber:12},
    {name:"Lauki-chana dal (no onion-garlic) with roti", serving:"1 katori dal + 2 rotis", diet:["veg","vegan","jain"], cal:480, protein:18, carbs:66, fat:11, fiber:10},
    {name:"Grilled chicken tikka with quinoa pulao", serving:"5-6 pieces + 1 bowl pulao", diet:["nonveg"], cal:560, protein:42, carbs:50, fat:16, fiber:6},
  ],
  dinner: [
    {name:"Palak paneer with roti (2)", serving:"1 katori sabzi + 2 rotis", diet:["veg"], cal:480, protein:22, carbs:42, fat:22, fiber:7},
    {name:"Moong dal khichdi with kadhi", serving:"1 bowl khichdi + 1 katori kadhi", diet:["veg"], cal:420, protein:16, carbs:60, fat:10, fiber:8},
    {name:"Vegetable stir-fry with brown rice", serving:"1 bowl mixed veg + 1 bowl rice", diet:["veg","vegan","jain"], cal:400, protein:12, carbs:58, fat:11, fiber:9},
    {name:"Tandoori fish with sautéed vegetables", serving:"1 fillet + side of veg", diet:["nonveg"], cal:440, protein:36, carbs:18, fat:20, fiber:5},
    {name:"Chana dal with lauki sabzi & roti", serving:"1 katori dal + sabzi + 2 rotis", diet:["veg","vegan"], cal:460, protein:19, carbs:64, fat:10, fiber:11},
    {name:"Grilled chicken with sautéed vegetables", serving:"200g chicken + veg", diet:["nonveg"], cal:420, protein:38, carbs:16, fat:18, fiber:5},
    {name:"Curd rice with pomegranate & tempering", serving:"1 bowl (~250g)", diet:["veg","jain"], cal:380, protein:11, carbs:56, fat:10, fiber:4},
    {name:"Soya chunk curry with roti (2)", serving:"1 katori curry + 2 rotis", diet:["veg","vegan"], cal:440, protein:26, carbs:50, fat:12, fiber:9},
  ],
  snack: [
    {name:"Roasted makhana (fox nuts)", serving:"1 small bowl (~30g)", diet:["veg","vegan","jain"], cal:150, protein:5, carbs:18, fat:6, fiber:3},
    {name:"Sprouts chaat", serving:"1 katori", diet:["veg","vegan"], cal:180, protein:10, carbs:24, fat:4, fiber:7},
    {name:"Roasted chana (chickpeas)", serving:"1 small bowl (~40g)", diet:["veg","vegan"], cal:190, protein:11, carbs:26, fat:5, fiber:6},
    {name:"Buttermilk (chaas) with roasted peanuts", serving:"1 glass + small handful peanuts", diet:["veg"], cal:170, protein:7, carbs:10, fat:11, fiber:2},
    {name:"Boiled eggs (2) with black pepper", serving:"2 eggs", diet:["nonveg"], cal:160, protein:13, carbs:1, fat:11, fiber:0},
    {name:"Fruit chaat (seasonal fruits)", serving:"1 bowl (~200g)", diet:["veg","vegan","jain"], cal:140, protein:2, carbs:34, fat:1, fiber:5},
    {name:"Mixed nuts (almonds, walnuts)", serving:"1 small handful (~25g)", diet:["veg","vegan","jain"], cal:170, protein:5, carbs:6, fat:14, fiber:3},
  ]
};

document.querySelectorAll('.chip-group').forEach(group=>{
  group.addEventListener('click', e=>{
    if(!e.target.classList.contains('chip')) return;
    group.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    e.target.classList.add('active');
  });
});

function activeChip(groupId){
  return document.querySelector('#'+groupId+' .chip.active').dataset.val;
}

function pickClosest(list, targetCal, usedNames){
  let candidates = list.filter(f => !usedNames.has(f.name));
  if(candidates.length === 0) candidates = list;
  candidates.sort((a,b)=> Math.abs(a.cal-targetCal) - Math.abs(b.cal-targetCal));
  // small randomization among top 3 closest so plan varies a bit
  const top = candidates.slice(0,3);
  const pick = top[Math.floor(Math.random()*top.length)];
  usedNames.add(pick.name);
  return pick;
}

// Holds the most recently generated plan, ready to be saved to MongoDB
let lastPlanData = null;

function generatePlan(){
  const age = parseFloat(document.getElementById('age').value) || 25;
  const sex = document.getElementById('sex').value;
  const height = parseFloat(document.getElementById('height').value) || 170;
  const weight = parseFloat(document.getElementById('weight').value) || 65;
  const activity = parseFloat(document.getElementById('activity').value);
  const goal = activeChip('goalChips');
  const diet = activeChip('dietChips');
  const mealsCount = parseInt(activeChip('mealChips'));

  // Mifflin-St Jeor BMR
  let bmr;
  if(sex === 'male'){
    bmr = 10*weight + 6.25*height - 5*age + 5;
  } else {
    bmr = 10*weight + 6.25*height - 5*age - 161;
  }
  let tdee = bmr * activity;

  let targetCal = tdee;
  if(goal === 'lose') targetCal = tdee - 450;
  if(goal === 'gain') targetCal = tdee + 350;
  targetCal = Math.max(1200, Math.round(targetCal));

  // Macro split depends on goal
  let proteinPct, carbPct, fatPct;
  if(goal === 'gain'){ proteinPct=0.30; carbPct=0.45; fatPct=0.25; }
  else if(goal === 'lose'){ proteinPct=0.35; carbPct=0.35; fatPct=0.30; }
  else { proteinPct=0.28; carbPct=0.44; fatPct=0.28; }

  const proteinG = Math.round((targetCal*proteinPct)/4);
  const carbG = Math.round((targetCal*carbPct)/4);
  const fatG = Math.round((targetCal*fatPct)/9);

  // Build meal structure
  let slots;
  if(mealsCount === 3) slots = ['breakfast','lunch','dinner'];
  else if(mealsCount === 4) slots = ['breakfast','lunch','snack','dinner'];
  else slots = ['breakfast','snack','lunch','snack','dinner'];

  const weights = {
    breakfast: 0.25, lunch: 0.35, dinner: 0.30, snack: 0.10
  };
  // normalize weights across chosen slots
  const totalW = slots.reduce((s,name)=> s + weights[name], 0);

  const usedNames = new Set();
  const chosenMeals = slots.map(slotName=>{
    const share = weights[slotName]/totalW;
    const targetForMeal = targetCal * share;
    const pool = FOODS[slotName].filter(f => f.diet.includes(diet));
    const food = pickClosest(pool.length? pool : FOODS[slotName], targetForMeal, usedNames);
    return {slot: slotName, food};
  });

  // Stash everything needed to persist this plan to MongoDB later
  lastPlanData = {
    profile: { age, sex, height, weight, activity, goal, diet, mealsCount },
    targetCal, proteinG, carbG, fatG,
    meals: chosenMeals.map(m => ({
      slot: m.slot,
      name: m.food.name,
      serving: m.food.serving,
      cal: m.food.cal,
      protein: m.food.protein,
      carbs: m.food.carbs,
      fat: m.food.fat,
      fiber: m.food.fiber
    }))
  };

  renderResults({targetCal, proteinG, carbG, fatG, chosenMeals});
}

function renderResults({targetCal, proteinG, carbG, fatG, chosenMeals}){
  const container = document.getElementById('results');
  const totalActualCal = chosenMeals.reduce((s,m)=> s+m.food.cal, 0);
  const totalProtein = chosenMeals.reduce((s,m)=> s+m.food.protein, 0);
  const totalCarbs = chosenMeals.reduce((s,m)=> s+m.food.carbs, 0);
  const totalFat = chosenMeals.reduce((s,m)=> s+m.food.fat, 0);
  const totalFiber = chosenMeals.reduce((s,m)=> s+m.food.fiber, 0);

  const pCal = totalProtein*4, cCal = totalCarbs*4, fCal = totalFat*9;
  const sumCal = pCal+cCal+fCal || 1;
  const pPct = Math.round(pCal/sumCal*100);
  const cPct = Math.round(cCal/sumCal*100);
  const fPct = 100-pPct-cPct;

  const slotLabel = {breakfast:"Breakfast", lunch:"Lunch", dinner:"Dinner", snack:"Snack"};

  let html = `
    <div class="day-summary">
      <div class="title">Daily Target</div>
      <div class="cal-big">${targetCal} <small>kcal / day</small></div>
      <div class="macro-bar">
        <div style="width:${pPct}%; background:var(--green);"></div>
        <div style="width:${cPct}%; background:var(--amber);"></div>
        <div style="width:${fPct}%; background:var(--red);"></div>
      </div>
      <div class="macro-legend">
        <div><span class="dot" style="background:var(--green);"></span>Protein ~${proteinG}g (${pPct}%)</div>
        <div><span class="dot" style="background:var(--amber);"></span>Carbs ~${carbG}g (${cPct}%)</div>
        <div><span class="dot" style="background:var(--red);"></span>Fat ~${fatG}g (${fPct}%)</div>
      </div>
      <button class="save-plan-btn" id="savePlanBtn" onclick="saveCurrentPlan()">💾 Save this plan</button>
    </div>
    <div class="meals-grid">
  `;

  chosenMeals.forEach(m=>{
    const f = m.food;
    html += `
      <div class="label-card">
        <div class="meal-head">
          <div class="eyebrow">${slotLabel[m.slot]}</div>
          <h3>${f.name}</h3>
        </div>
        <div class="facts-title">Nutrition Facts</div>
        <div class="serving"><span>${f.serving}</span><span>Est. per meal</span></div>
        <div class="cal-row">
          <span class="lbl">Calories</span>
          <span class="val">${f.cal}</span>
        </div>
        <div class="nutrient-row bold"><span>Protein</span><span class="val-wrap">${f.protein} g</span></div>
        <div class="nutrient-row"><span>Carbohydrates</span><span class="val-wrap">${f.carbs} g</span></div>
        <div class="nutrient-row"><span>Fat</span><span class="val-wrap">${f.fat} g</span></div>
        <div class="nutrient-row"><span>Fiber</span><span class="val-wrap">${f.fiber} g</span></div>
        <div class="foot">Part of your ${chosenMeals.length}-meal plan · ${Math.round(f.cal/targetCal*100)}% of daily calories</div>
      </div>
    `;
  });

  html += `</div>`;
  container.innerHTML = html;
}

/* ---------- MongoDB save / load (talks to server.js -> db.js) ---------- */

async function saveCurrentPlan(){
  if(!lastPlanData) return;
  const btn = document.getElementById('savePlanBtn');
  btn.disabled = true;
  btn.textContent = 'Saving...';
  try{
    const res = await fetch('/api/plans', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(lastPlanData)
    });
    if(!res.ok) throw new Error('Save failed');
    btn.textContent = '✔ Saved';
    loadSavedPlans();
  }catch(err){
    console.error(err);
    btn.textContent = 'Could not save (is the server/MongoDB running?)';
    btn.disabled = false;
  }
}

async function loadSavedPlans(){
  const container = document.getElementById('savedPlans');
  try{
    const res = await fetch('/api/plans');
    const data = await res.json();
    const plans = data.plans || [];
    if(plans.length === 0){
      container.innerHTML = `<div class="empty-state small">No saved plans yet — generate a plan above and hit "Save this plan".</div>`;
      return;
    }
    container.innerHTML = plans.map(p => {
      const date = new Date(p.createdAt).toLocaleString();
      const note = p.note ? p.note : '<em style="color:var(--gray);">No note</em>';
      return `
        <div class="saved-item">
          <div class="date">${date}</div>
          <div class="cal">${p.targetCal} <small style="font-size:12px;">kcal</small></div>
          <div class="meta">${p.profile.diet} · ${p.profile.goal} · ${p.meals.length} meals</div>
          <div class="meta" style="margin-top:-6px;">Note: ${note}</div>
          <div class="actions">
            <button class="load-btn" onclick="editPlanNote('${p._id}')">Edit note</button>
            <button class="delete-btn" onclick="deletePlan('${p._id}')">Delete</button>
          </div>
        </div>
      `;
    }).join('');
  }catch(err){
    console.error(err);
    container.innerHTML = `<div class="empty-state small">Couldn't reach the server. Make sure "node server.js" is running and MongoDB is up.</div>`;
  }
}

async function editPlanNote(id){
  const newNote = prompt('Edit note for this saved plan:');
  if(newNote === null) return; // user cancelled
  try{
    await fetch('/api/plans/'+id, {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ note: newNote })
    });
    loadSavedPlans();
  }catch(err){
    console.error(err);
  }
}

async function deletePlan(id){
  try{
    await fetch('/api/plans/'+id, { method:'DELETE' });
    loadSavedPlans();
  }catch(err){
    console.error(err);
  }
}

// Load any previously saved plans as soon as the page opens
document.addEventListener('DOMContentLoaded', loadSavedPlans);
