import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronDown, ChevronUp, Shuffle, ShoppingCart, Clock, UtensilsCrossed, Coffee, Sun, Moon as MoonIcon, Apple, X, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STORAGE_KEY = 'alkalean_meal_swaps';

const getSwaps = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
};
const saveSwaps = (s) => localStorage.setItem(STORAGE_KEY, JSON.stringify(s));

const getWeekNum = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  return Math.floor((now - start) / 604800000);
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const BREAKFASTS = [
  { name: 'Green Alkaline Smoothie', time: '5 min', ingredients: ['1 cup spinach', '1 banana', '½ avocado', '1 cup almond milk', '1 tbsp chia seeds', '½ cup frozen mango'], steps: ['Blend all ingredients until smooth.', 'Pour into a glass and top with chia seeds.'] },
  { name: 'Avocado Toast with Sprouts', time: '8 min', ingredients: ['2 slices whole grain bread', '1 ripe avocado', '1 cup alfalfa sprouts', '1 tbsp lemon juice', 'Pinch of sea salt', 'Red pepper flakes'], steps: ['Toast bread until golden.', 'Mash avocado with lemon juice and salt.', 'Spread on toast, top with sprouts and pepper flakes.'] },
  { name: 'Overnight Oats with Berries', time: '5 min prep', ingredients: ['½ cup rolled oats', '1 cup almond milk', '1 tbsp maple syrup', '½ cup mixed berries', '1 tbsp flaxseeds', '2 tbsp coconut yogurt'], steps: ['Mix oats, milk, maple syrup and flaxseeds in a jar.', 'Refrigerate overnight.', 'Top with berries and yogurt before eating.'] },
  { name: 'Spinach Mushroom Scramble', time: '10 min', ingredients: ['3 eggs', '1 cup spinach', '½ cup sliced mushrooms', '1 tbsp olive oil', '¼ avocado', 'Salt and pepper'], steps: ['Heat olive oil in a pan over medium heat.', 'Sauté mushrooms for 3 minutes, add spinach until wilted.', 'Pour in beaten eggs, scramble until set.', 'Serve with sliced avocado.'] },
  { name: 'Chia Seed Pudding', time: '5 min prep', ingredients: ['3 tbsp chia seeds', '1 cup coconut milk', '1 tbsp honey', '½ tsp vanilla extract', '¼ cup granola', 'Fresh kiwi slices'], steps: ['Mix chia seeds, coconut milk, honey and vanilla.', 'Refrigerate for at least 4 hours or overnight.', 'Top with granola and kiwi slices.'] },
  { name: 'Alkaline Breakfast Bowl', time: '10 min', ingredients: ['1 cup cooked quinoa', '½ avocado sliced', '1 cup steamed kale', '2 tbsp pumpkin seeds', '1 tbsp tahini', 'Lemon juice'], steps: ['Warm the quinoa and place in a bowl.', 'Arrange kale, avocado and pumpkin seeds on top.', 'Drizzle with tahini and lemon juice.'] },
  { name: 'Buckwheat Pancakes', time: '15 min', ingredients: ['1 cup buckwheat flour', '1 cup almond milk', '1 egg', '1 tbsp coconut oil', '½ cup blueberries', '1 tbsp maple syrup'], steps: ['Mix flour, milk and egg into a smooth batter.', 'Heat coconut oil in a pan over medium heat.', 'Pour small rounds, add blueberries, flip when bubbles form.', 'Serve with maple syrup.'] },
  { name: 'Warm Lemon Quinoa Porridge', time: '12 min', ingredients: ['½ cup quinoa', '1 cup almond milk', '1 tbsp lemon zest', '1 tbsp honey', '¼ cup walnuts', 'Cinnamon pinch'], steps: ['Cook quinoa in almond milk over medium heat for 10 minutes.', 'Stir in lemon zest, honey and cinnamon.', 'Top with crushed walnuts and serve warm.'] },
];

const LUNCHES = [
  { name: 'Kale Quinoa Power Bowl', time: '15 min', ingredients: ['1 cup cooked quinoa', '2 cups chopped kale', '½ cup chickpeas', '¼ cup dried cranberries', '2 tbsp olive oil', '1 tbsp apple cider vinegar'], steps: ['Massage kale with olive oil and vinegar for 2 minutes.', 'Combine with quinoa, chickpeas and cranberries.', 'Season with salt and pepper.'] },
  { name: 'Alkaline Veggie Wrap', time: '10 min', ingredients: ['1 large whole grain tortilla', '½ avocado mashed', '1 cup mixed greens', '½ cup shredded carrots', '¼ cup hummus', '½ cucumber sliced'], steps: ['Spread hummus and avocado on the tortilla.', 'Layer greens, carrots and cucumber.', 'Roll tightly and slice in half.'] },
  { name: 'Lentil Vegetable Soup', time: '25 min', ingredients: ['1 cup red lentils', '2 carrots diced', '2 celery stalks diced', '1 onion diced', '3 cups vegetable broth', '1 tsp turmeric'], steps: ['Sauté onion, carrots and celery in olive oil for 5 minutes.', 'Add lentils, broth and turmeric, bring to boil.', 'Simmer for 20 minutes until lentils are tender.', 'Season with salt and pepper.'] },
  { name: 'Grilled Chicken Alkaline Salad', time: '15 min', ingredients: ['1 grilled chicken breast sliced', '3 cups mixed greens', '½ avocado', '¼ cup sunflower seeds', '½ cup cherry tomatoes', '2 tbsp lemon olive oil dressing'], steps: ['Arrange mixed greens on a plate.', 'Top with sliced chicken, avocado, tomatoes and seeds.', 'Drizzle with lemon olive oil dressing.'] },
  { name: 'Sweet Potato Black Bean Bowl', time: '20 min', ingredients: ['1 sweet potato cubed', '½ cup black beans', '1 cup brown rice', '¼ cup corn', '2 tbsp salsa verde', '1 tbsp olive oil'], steps: ['Roast sweet potato cubes with olive oil at 400°F for 15 minutes.', 'Combine with warm rice, black beans and corn.', 'Top with salsa verde.'] },
  { name: 'Zucchini Noodle Stir-Fry', time: '12 min', ingredients: ['2 zucchinis spiralized', '1 cup broccoli florets', '½ bell pepper sliced', '2 tbsp coconut aminos', '1 tbsp sesame oil', '1 tbsp sesame seeds'], steps: ['Heat sesame oil in a wok over high heat.', 'Stir-fry broccoli and pepper for 3 minutes.', 'Add zucchini noodles and coconut aminos, cook 2 minutes.', 'Top with sesame seeds.'] },
  { name: 'Mediterranean Chickpea Bowl', time: '10 min', ingredients: ['1 cup chickpeas', '1 cup cucumber diced', '½ cup cherry tomatoes halved', '¼ cup kalamata olives', '2 tbsp olive oil', '1 tbsp lemon juice', '¼ cup feta crumbles'], steps: ['Combine chickpeas, cucumber, tomatoes and olives.', 'Dress with olive oil and lemon juice.', 'Top with feta crumbles.'] },
  { name: 'Stuffed Bell Peppers', time: '25 min', ingredients: ['2 bell peppers halved', '1 cup cooked quinoa', '½ cup black beans', '¼ cup corn', '¼ cup diced tomatoes', '1 tsp cumin'], steps: ['Preheat oven to 375°F.', 'Mix quinoa, beans, corn, tomatoes and cumin.', 'Fill pepper halves with mixture.', 'Bake for 20 minutes until peppers are tender.'] },
];

const DINNERS = [
  { name: 'Baked Salmon with Asparagus', time: '20 min', ingredients: ['2 salmon fillets', '1 bunch asparagus trimmed', '2 tbsp olive oil', '1 lemon sliced', '2 cloves garlic minced', 'Fresh dill'], steps: ['Preheat oven to 400°F.', 'Place salmon and asparagus on a baking sheet.', 'Drizzle with olive oil, top with garlic and lemon slices.', 'Bake 15 minutes. Garnish with dill.'] },
  { name: 'Cauliflower Rice Stir-Fry', time: '15 min', ingredients: ['3 cups cauliflower rice', '1 cup snap peas', '1 carrot julienned', '2 eggs scrambled', '2 tbsp coconut aminos', '1 tbsp sesame oil', 'Green onions'], steps: ['Heat sesame oil in a large pan.', 'Sauté snap peas and carrot for 3 minutes.', 'Add cauliflower rice, cook 5 minutes.', 'Push aside, scramble eggs, then mix all together with coconut aminos.'] },
  { name: 'Herb-Crusted Chicken with Greens', time: '25 min', ingredients: ['2 chicken breasts', '2 tbsp Dijon mustard', '¼ cup almond flour', '1 tbsp dried herbs', '4 cups mixed greens', '2 tbsp balsamic vinegar'], steps: ['Coat chicken with mustard, then press almond flour and herbs mixture.', 'Bake at 400°F for 20 minutes until golden.', 'Serve sliced over mixed greens with balsamic.'] },
  { name: 'Vegetable Curry', time: '25 min', ingredients: ['1 can coconut milk', '2 cups mixed vegetables', '1 cup chickpeas', '2 tbsp curry paste', '1 cup brown rice', 'Fresh cilantro'], steps: ['Cook rice according to package directions.', 'Sauté curry paste in a pot for 1 minute.', 'Add coconut milk, vegetables and chickpeas.', 'Simmer 15 minutes. Serve over rice with cilantro.'] },
  { name: 'Fish Lettuce Wraps', time: '15 min', ingredients: ['2 white fish fillets', '8 butter lettuce leaves', '1 mango diced', '¼ red onion diced', '1 jalapeño minced', '2 tbsp lime juice', 'Cilantro'], steps: ['Season fish with salt and lime, grill or pan-sear 4 minutes per side.', 'Flake fish into pieces.', 'Mix mango, onion, jalapeño, lime and cilantro for salsa.', 'Fill lettuce cups with fish and top with mango salsa.'] },
  { name: 'Stuffed Portobello Mushrooms', time: '20 min', ingredients: ['4 large portobello caps', '1 cup spinach chopped', '½ cup sun-dried tomatoes', '¼ cup goat cheese', '2 tbsp pine nuts', '1 tbsp olive oil'], steps: ['Remove mushroom stems, brush caps with olive oil.', 'Mix spinach, sun-dried tomatoes, goat cheese and pine nuts.', 'Fill caps with mixture.', 'Bake at 375°F for 15 minutes.'] },
  { name: 'Turkey Veggie Meatballs', time: '25 min', ingredients: ['1 lb ground turkey', '1 zucchini grated', '¼ cup almond flour', '1 egg', '1 tsp Italian seasoning', '2 cups marinara sauce', 'Fresh basil'], steps: ['Mix turkey, zucchini, almond flour, egg and seasoning.', 'Form into 12 meatballs.', 'Bake at 400°F for 15 minutes.', 'Heat marinara, add meatballs and simmer 5 minutes. Top with basil.'] },
  { name: 'Lemon Herb Tofu Bowl', time: '20 min', ingredients: ['1 block firm tofu pressed and cubed', '2 cups roasted vegetables', '2 tbsp olive oil', '1 lemon juiced', '2 cloves garlic', '1 tbsp fresh rosemary', '1 cup cooked farro'], steps: ['Toss tofu cubes in olive oil, lemon, garlic and rosemary.', 'Bake at 400°F for 20 minutes, flipping halfway.', 'Serve over farro with roasted vegetables.'] },
];

const SNACKS = [
  { name: 'Alkaline Trail Mix', time: '2 min', ingredients: ['¼ cup almonds', '¼ cup pumpkin seeds', '2 tbsp goji berries', '2 tbsp coconut flakes', '1 tbsp cacao nibs'], steps: ['Mix all ingredients together.', 'Store in an airtight container.'] },
  { name: 'Cucumber Hummus Bites', time: '5 min', ingredients: ['1 large cucumber', '¼ cup hummus', '1 tbsp paprika', 'Fresh dill sprigs'], steps: ['Slice cucumber into thick rounds.', 'Top each with a dollop of hummus.', 'Sprinkle with paprika and dill.'] },
  { name: 'Apple Almond Butter Slices', time: '3 min', ingredients: ['1 apple sliced', '2 tbsp almond butter', '1 tbsp hemp seeds', 'Cinnamon pinch'], steps: ['Arrange apple slices on a plate.', 'Drizzle with almond butter.', 'Sprinkle hemp seeds and cinnamon.'] },
  { name: 'Celery Cashew Cream Sticks', time: '5 min', ingredients: ['4 celery stalks', '¼ cup cashew cream cheese', '1 tbsp dried cranberries', '1 tbsp chopped walnuts'], steps: ['Fill celery sticks with cashew cream.', 'Top with cranberries and walnuts.'] },
  { name: 'Mixed Berry Antioxidant Cup', time: '3 min', ingredients: ['½ cup blueberries', '½ cup raspberries', '¼ cup coconut yogurt', '1 tbsp honey', 'Fresh mint leaves'], steps: ['Layer berries in a cup.', 'Top with coconut yogurt and honey.', 'Garnish with mint.'] },
  { name: 'Crispy Roasted Chickpeas', time: '25 min', ingredients: ['1 can chickpeas drained', '1 tbsp olive oil', '½ tsp smoked paprika', '¼ tsp garlic powder', 'Pinch cayenne'], steps: ['Pat chickpeas dry with a towel.', 'Toss with olive oil and spices.', 'Bake at 400°F for 20-25 minutes until crispy.'] },
  { name: 'Avocado Deviled Eggs', time: '10 min', ingredients: ['3 hard-boiled eggs', '½ avocado', '1 tsp lime juice', 'Pinch of salt', 'Paprika for garnish'], steps: ['Halve eggs and remove yolks.', 'Mash yolks with avocado, lime and salt.', 'Pipe mixture back into whites.', 'Dust with paprika.'] },
  { name: 'Green Detox Juice Shot', time: '5 min', ingredients: ['1 cup cucumber', '1 cup celery', '½ green apple', '1 inch ginger', '½ lemon juiced'], steps: ['Blend all ingredients with ¼ cup water.', 'Strain through a fine mesh if desired.', 'Serve immediately.'] },
];

const SLOT_META = [
  { key: 'breakfast', label: 'Breakfast', icon: Coffee, color: 'text-amber-500', bg: 'bg-amber-50 border-amber-100', pool: BREAKFASTS },
  { key: 'lunch', label: 'Lunch', icon: Sun, color: 'text-orange-500', bg: 'bg-orange-50 border-orange-100', pool: LUNCHES },
  { key: 'dinner', label: 'Dinner', icon: MoonIcon, color: 'text-indigo-500', bg: 'bg-indigo-50 border-indigo-100', pool: DINNERS },
  { key: 'snack', label: 'Snack', icon: Apple, color: 'text-emerald-500', bg: 'bg-emerald-50 border-emerald-100', pool: SNACKS },
];

const PRIMES = [1, 3, 5, 7];

const SHOP_CATEGORIES = {
  produce: ['spinach','kale','avocado','banana','mango','cucumber','carrot','celery','broccoli','zucchini','bell pepper','tomato','cherry tomato','asparagus','sweet potato','mushroom','portobello','onion','lettuce','apple','blueberr','raspberr','kiwi','lemon','lime','ginger','jalapeño','green onion','snap pea','mint','dill','basil','cilantro','rosemary','sprout','greens'],
  protein: ['chicken','salmon','fish','turkey','tofu','egg','chickpea','lentil','black bean'],
  pantry: ['quinoa','oat','rice','farro','buckwheat','almond flour','tortilla','bread','olive oil','coconut oil','sesame oil','coconut aminos','vinegar','balsamic','maple syrup','honey','tahini','hummus','salsa','marinara','curry paste','coconut milk','almond milk','coconut yogurt','chia','flax','hemp','pumpkin seed','sunflower seed','walnut','almond','cashew','pine nut','cacao','goji','coconut flake','cranberr','granola','sesame seed'],
  dairy: ['feta','goat cheese','yogurt'],
};

const categorize = (ingredient) => {
  const lower = ingredient.toLowerCase();
  for (const [cat, keywords] of Object.entries(SHOP_CATEGORIES)) {
    if (keywords.some(k => lower.includes(k))) return cat;
  }
  return 'pantry';
};

const MealPlanner = () => {
  const navigate = useNavigate();
  const weekNum = getWeekNum();
  const [selectedDay, setSelectedDay] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);
  const [expandedSlot, setExpandedSlot] = useState(null);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [swaps, setSwaps] = useState(getSwaps);
  const [checkedItems, setCheckedItems] = useState({});

  const getMealIndex = (dayIdx, slotIdx) => {
    const swapKey = `${weekNum}_${dayIdx}_${slotIdx}`;
    if (swaps[swapKey] !== undefined) return swaps[swapKey];
    return (weekNum * PRIMES[slotIdx] + dayIdx) % 8;
  };

  const getMeal = (dayIdx, slotIdx) => SLOT_META[slotIdx].pool[getMealIndex(dayIdx, slotIdx)];

  const handleSwap = (dayIdx, slotIdx) => {
    const current = getMealIndex(dayIdx, slotIdx);
    const next = (current + 1) % 8;
    const swapKey = `${weekNum}_${dayIdx}_${slotIdx}`;
    const updated = { ...swaps, [swapKey]: next };
    setSwaps(updated);
    saveSwaps(updated);
  };

  const weekMeals = useMemo(() => {
    const meals = [];
    for (let d = 0; d < 7; d++) {
      meals.push(SLOT_META.map((_, s) => getMeal(d, s)));
    }
    return meals;
  }, [weekNum, swaps]);

  const shoppingList = useMemo(() => {
    const allIngredients = {};
    weekMeals.forEach(dayMeals => {
      dayMeals.forEach(meal => {
        meal.ingredients.forEach(ing => {
          const key = ing.toLowerCase();
          if (!allIngredients[key]) allIngredients[key] = ing;
        });
      });
    });
    const grouped = { produce: [], protein: [], pantry: [], dairy: [] };
    Object.values(allIngredients).forEach(ing => {
      grouped[categorize(ing)].push(ing);
    });
    return grouped;
  }, [weekMeals]);

  const catLabels = { produce: 'Produce', protein: 'Protein', pantry: 'Pantry & Grains', dairy: 'Dairy & Alt' };
  const catColors = { produce: 'text-green-600', protein: 'text-red-500', pantry: 'text-amber-600', dairy: 'text-blue-500' };

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <div className="mb-5">
        <div className="flex items-center space-x-2">
          <UtensilsCrossed size={24} className="text-[#6B3FA0]" />
          <h1 className="text-2xl font-bold text-gray-900">Meal Planner</h1>
        </div>
        <p className="text-gray-500 text-sm mt-1">Alkaline-friendly meals, refreshed every week</p>
      </div>

      {/* Day Tabs */}
      <div className="flex space-x-1 mb-5 overflow-x-auto">
        {DAYS.map((day, i) => (
          <button
            key={day}
            onClick={() => { setSelectedDay(i); setExpandedSlot(null); }}
            className={`flex-1 min-w-[44px] py-2 rounded-xl text-xs font-bold transition-all ${selectedDay === i ? 'bg-[#6B3FA0] text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200'}`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Meal Cards */}
      <div className="space-y-3">
        {SLOT_META.map((slot, slotIdx) => {
          const meal = getMeal(selectedDay, slotIdx);
          const Icon = slot.icon;
          const isExpanded = expandedSlot === slotIdx;

          return (
            <div key={slot.key} className={`rounded-2xl border overflow-hidden transition-all ${slot.bg}`}>
              <button
                onClick={() => setExpandedSlot(isExpanded ? null : slotIdx)}
                className="w-full flex items-center p-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className={slot.color} />
                </div>
                <div className="flex-1 text-left ml-3 min-w-0">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{slot.label}</p>
                  <p className="text-sm font-bold text-gray-900 truncate">{meal.name}</p>
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                  <span className="text-[10px] text-gray-400 flex items-center"><Clock size={10} className="mr-0.5" />{meal.time}</span>
                  {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-3.5 pb-3.5 animate-fade-in">
                  <div className="bg-white/60 rounded-xl p-3 mb-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Ingredients</p>
                    <div className="grid grid-cols-2 gap-1">
                      {meal.ingredients.map((ing, idx) => (
                        <p key={idx} className="text-xs text-gray-600">• {ing}</p>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/60 rounded-xl p-3 mb-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Steps</p>
                    {meal.steps.map((step, idx) => (
                      <p key={idx} className="text-xs text-gray-600 mb-1">
                        <span className="font-bold text-[#6B3FA0]">{idx + 1}.</span> {step}
                      </p>
                    ))}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleSwap(selectedDay, slotIdx); }}
                    className="flex items-center space-x-1.5 text-xs font-bold text-[#6B3FA0] hover:text-[#5A2E8E] transition-colors"
                  >
                    <Shuffle size={14} />
                    <span>Swap for another option</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Shopping List Button */}
      <button
        onClick={() => setShowShoppingList(true)}
        className="w-full mt-5 bg-[#D4874D] text-white font-semibold py-3.5 rounded-xl flex items-center justify-center space-x-2 hover:bg-[#C07A44] transition-colors"
      >
        <ShoppingCart size={18} />
        <span>Weekly Shopping List</span>
      </button>

      {/* Shopping List Modal */}
      {showShoppingList && (
        <div className="fixed inset-0 z-[90] bg-black/50 animate-fade-in" onClick={() => setShowShoppingList(false)}>
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-md flex flex-col" style={{ maxHeight: '80vh' }} onClick={e => e.stopPropagation()}>
            <div className="bg-white rounded-t-3xl flex flex-col overflow-hidden" style={{ maxHeight: '80vh' }}>
              <div className="px-5 pt-5 pb-3 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Shopping List</h3>
                  <p className="text-xs text-gray-500">All ingredients for this week</p>
                </div>
                <button onClick={() => setShowShoppingList(false)} className="p-2 rounded-full hover:bg-gray-100">
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
              <div className="p-5 space-y-4 overflow-y-auto flex-1">
                {Object.entries(shoppingList).map(([cat, items]) => items.length > 0 && (
                  <div key={cat}>
                    <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${catColors[cat]}`}>{catLabels[cat]}</p>
                    <div className="space-y-1">
                      {items.map((item, idx) => {
                        const key = `${cat}_${idx}`;
                        return (
                          <button
                            key={key}
                            onClick={() => setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }))}
                            className={`w-full flex items-center p-2 rounded-lg transition-all text-left ${checkedItems[key] ? 'bg-gray-50 line-through text-gray-300' : 'bg-white text-gray-700'}`}
                          >
                            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mr-2.5 transition-all ${checkedItems[key] ? 'bg-[#6B3FA0] border-[#6B3FA0]' : 'border-gray-300'}`}>
                              {checkedItems[key] && <Check size={12} className="text-white" />}
                            </div>
                            <span className="text-xs">{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tip */}
      <div className="mt-5 bg-purple-50 rounded-2xl p-4 border border-purple-100">
        <p className="text-xs text-purple-700 leading-relaxed">
          <strong>Tip:</strong> Meals rotate automatically every week. Don't like a suggestion? Tap any meal to expand it and hit swap for a different option.
        </p>
      </div>
    </div>
  );
};

export default MealPlanner;
