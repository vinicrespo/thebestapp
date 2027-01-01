export const TOTAL_DAYS = 60;

export const PHASES = [
  { id: 1, name: 'Reset', start: 1, end: 7, icon: '🌿', fast: 12, desc: 'Calm the bloat and set your rhythm. Gentle drinks, simple meals, short workouts.', win: 'Most women notice less bloating first.' },
  { id: 2, name: 'Rebuild', start: 8, end: 21, icon: '🌱', fast: 12, desc: 'Feed your gut. More fiber, fermented foods and protein at every meal.', win: 'Steadier digestion and fewer cravings.' },
  { id: 3, name: 'Accelerate', start: 22, end: 45, icon: '🔥', fast: 13, desc: 'The push phase. Longer workouts, spicier shots, and a slightly longer overnight break.', win: 'Stronger legs and core, clothes fitting differently.' },
  { id: 4, name: 'Lock It In', start: 46, end: 60, icon: '👑', fast: 12, desc: 'Turn the plan into your normal life so the results stay.', win: 'Habits you keep without thinking.' },
];

export const LEVERS = [
  { id: 'shot', label: 'Accelerator Shot', icon: '🥤' },
  { id: 'meal', label: 'Protein-First Meal', icon: '🍽️' },
  { id: 'fiber', label: 'Gut Food of the Day', icon: '🥦' },
  { id: 'water', label: 'Hydration Target', icon: '💧' },
  { id: 'move', label: 'Easy Guided Movement', icon: '💪' },
  { id: 'window', label: 'Overnight Kitchen Break', icon: '⏰' },
  { id: 'sleep', label: 'Evening Wind-Down', icon: '🌙' },
];

export const GOALS = [
  { id: 'bloat', label: 'Beat the bloat', icon: '🎈' },
  { id: 'plateau', label: 'Break a plateau', icon: '📉' },
  { id: 'cravings', label: 'Control cravings', icon: '🍪' },
  { id: 'tone', label: 'Firm legs & glutes', icon: '🦵' },
];

export const LEVELS = [
  { id: 'gentle', label: 'Gentle', desc: 'Low impact, chair-friendly' },
  { id: 'moderate', label: 'Moderate', desc: 'I walk or move most weeks' },
  { id: 'active', label: 'Active', desc: 'I already exercise' },
];

// gentle: no vinegar, hot spices or concentrated turmeric
const SHOTS = [
  { id: 'cucumber-mint', phases: [1], gentle: true, title: 'Cucumber Mint Cooler', time: '2 min', ingredients: ['8oz cold water', '5 thin cucumber slices', '4 fresh mint leaves', '1 squeeze of lemon'], steps: ['Crush the mint and cucumber in the glass with a spoon.', 'Add the lemon and water, stir, and wait 2 minutes.', 'Drink slowly. Eat the cucumber too.'], why: 'An easy first glass of water that settles a puffy, heavy stomach.' },
  { id: 'ginger-lemon', phases: [1, 2], gentle: true, title: 'Warm Ginger Lemon', time: '2 min + 5 min steep', ingredients: ['8oz hot water', '3 thin slices fresh ginger', 'Juice of 1/4 lemon', '1/2 tsp honey (optional)'], steps: ['Steep the ginger in hot water for 5 minutes.', 'Add the lemon and honey.', 'Sip while it is warm, 15 minutes before breakfast.'], why: 'Ginger helps food move out of the stomach and eases that too-full feeling.' },
  { id: 'fennel', phases: [1], gentle: true, title: 'Fennel De-Bloat Tea', time: '1 min + 7 min steep', ingredients: ['8oz hot water', '1 tsp fennel seeds', '1 thin orange slice'], steps: ['Lightly crush the seeds with the back of a spoon.', 'Steep covered for 7 minutes, then strain.', 'Add the orange slice and sip.'], why: 'Fennel is a traditional after-meal remedy for gas and cramping.' },
  { id: 'peppermint', phases: [1, 4], gentle: true, title: 'Iced Peppermint Green', time: '2 min + 3 min steep', ingredients: ['8oz hot water', '1 peppermint tea bag', '1 green tea bag', 'Ice'], steps: ['Steep both tea bags for 3 minutes.', 'Pour over ice and stir.', 'Drink before noon so the caffeine does not touch your sleep.'], why: 'Peppermint relaxes the gut; green tea gives a light lift. Skip the mint if you get reflux.' },
  { id: 'coconut-lime', phases: [1, 2], gentle: true, title: 'Coconut Lime Refresher', time: '1 min', ingredients: ['6oz unsweetened coconut water', '2oz cold water', 'Juice of 1/4 lime'], steps: ['Stir everything together over ice.', 'Drink with or just before breakfast.'], why: 'Potassium and fluids in one glass, useful after a salty dinner.' },
  { id: 'acv-apple', phases: [2, 3], title: 'Apple Cinnamon ACV', time: '2 min', ingredients: ['10oz water', '2 tsp apple cider vinegar', '1 pinch cinnamon', '1 oz unsweetened apple juice'], steps: ['Add the vinegar to the full glass of water. Never drink it straight.', 'Stir in the cinnamon and apple juice.', 'Drink through a straw with breakfast, then rinse your mouth.'], why: 'Vinegar with a meal can soften the blood sugar rise after carbs.' },
  { id: 'chia', phases: [2, 3, 4], gentle: true, title: 'Chia Lemon Fiber Shot', time: '1 min + 10 min rest', ingredients: ['10oz water', '1 tbsp chia seeds', 'Juice of 1/4 lemon'], steps: ['Stir the chia into the water for 30 seconds.', 'Wait 10 minutes and stir again so it turns to gel.', 'Drink it, then have another half glass of plain water.'], why: 'About 5g of fiber before your day even starts, and it keeps you full.' },
  { id: 'kefir-berry', phases: [2, 4], gentle: true, title: 'Kefir Berry Shot', time: '2 min', ingredients: ['4oz plain kefir', '1/4 cup frozen berries', '1/2 tsp honey (optional)'], steps: ['Blend or mash the berries into the kefir.', 'Drink with breakfast.'], why: 'Live cultures plus berry fiber: the two things your gut is looking for.' },
  { id: 'golden', phases: [2, 3], title: 'Golden Ginger Shot', time: '2 min', ingredients: ['4oz warm water', '1/4 tsp turmeric', '1/4 tsp ground ginger', '1 small pinch black pepper', 'Juice of 1/4 lemon'], steps: ['Whisk the spices with a splash of hot water until smooth.', 'Top up with warm water and lemon.', 'Drink with food, not on an empty stomach.'], why: 'A warming spice mix. Food and pepper help your body absorb turmeric.' },
  { id: 'kiwi', phases: [2, 4], gentle: true, title: 'Green Kiwi Shot', time: '2 min', ingredients: ['1 ripe kiwi', '4oz cold water', '1 small handful spinach'], steps: ['Blend for 30 seconds.', 'Drink right away.'], why: 'Kiwi has real research behind it for keeping you regular.' },
  { id: 'cayenne', phases: [3], title: 'Citrus Fire Shot', time: '2 min', ingredients: ['6oz water', 'Juice of 1/2 lemon', '1 tiny pinch cayenne', '1/2 tsp honey'], steps: ['Stir well so the cayenne does not sit at the bottom.', 'Drink with breakfast.', 'Too hot? Halve the pinch tomorrow.'], why: 'A little heat wakes you up and can take the edge off appetite.' },
  { id: 'matcha', phases: [3, 4], title: 'Matcha Ginger Lift', time: '2 min', ingredients: ['6oz hot water (not boiling)', '1/2 tsp matcha', '1 thin slice ginger', '2oz milk of choice'], steps: ['Whisk the matcha with a splash of water until there are no lumps.', 'Add the rest of the water, ginger and milk.', 'Have it 30 minutes before your workout, before noon.'], why: 'Gentle caffeine for the days you move more.' },
  { id: 'beet', phases: [3], gentle: true, title: 'Beet Orange Pre-Workout', time: '2 min', ingredients: ['1/4 cup cooked beet', '4oz water', 'Juice of 1/2 orange'], steps: ['Blend until smooth.', 'Drink about an hour before your workout.'], why: 'Beets support blood flow to working muscles. Pink urine afterwards is normal.' },
  { id: 'cinnamon-coffee', phases: [3, 4], title: 'Cinnamon Protein Coffee', time: '2 min', ingredients: ['6oz coffee', '4oz milk of choice', '1 scoop collagen or vanilla protein', '1 pinch cinnamon'], steps: ['Froth or blend the milk with the protein and cinnamon.', 'Pour in the coffee.', 'Count it as part of your breakfast protein.'], why: 'Turns the coffee you already drink into something that keeps you full.' },
];

const MEALS = [
  { title: 'Greek Yogurt Power Bowl', slot: 'Breakfast', time: '5 min', tags: ['High protein', 'No cook'], ingredients: ['1 cup plain Greek yogurt', '1/2 cup berries', '1 tbsp chia seeds', '1 tbsp chopped walnuts', '1 tsp honey'], steps: ['Spoon the yogurt into a bowl.', 'Top with berries, chia and walnuts.', 'Drizzle with honey.'], swap: 'Dairy-free: use soy yogurt, which has the most protein of the plant options.' },
  { title: 'Lemon Chicken Sheet Pan', slot: 'Dinner', time: '35 min', tags: ['High protein', 'One pan'], ingredients: ['2 chicken breasts', '2 cups broccoli florets', '1 red bell pepper, sliced', '1 tbsp olive oil', '1 lemon', '2 garlic cloves, minced', 'Salt, pepper, oregano'], steps: ['Heat the oven to 425°F (220°C).', 'Toss the vegetables with half the oil, salt and pepper on a sheet pan.', 'Rub the chicken with the rest of the oil, garlic, oregano and lemon zest. Add to the pan.', 'Roast 20-25 minutes until the chicken reaches 165°F (74°C). Finish with lemon juice.'], swap: 'Use salmon and cut the time to 14 minutes.' },
  { title: 'Spinach & Feta Egg Scramble', slot: 'Breakfast', time: '8 min', tags: ['High protein', 'Low carb'], ingredients: ['3 eggs', '2 handfuls spinach', '2 tbsp crumbled feta', '5 cherry tomatoes, halved', '1 tsp olive oil'], steps: ['Warm the oil and cook the tomatoes for 2 minutes.', 'Add the spinach until it wilts.', 'Pour in the beaten eggs and stir slowly until just set. Top with feta.'], swap: 'Add a slice of whole grain toast on workout days.' },
  { title: 'Turkey & White Bean Soup', slot: 'Lunch', time: '25 min', tags: ['High fiber', 'Freezer friendly'], ingredients: ['1 lb ground turkey', '1 can white beans, rinsed', '4 cups low-sodium broth', '2 carrots, diced', '3 cups chopped kale', '1 tsp Italian seasoning'], steps: ['Brown the turkey in a large pot.', 'Add carrots and seasoning and cook for 3 minutes.', 'Add broth and beans and simmer for 12 minutes.', 'Stir in the kale for the last 3 minutes. Makes 4 bowls.'], swap: 'Beans make you gassy? Start with half a can and build up.' },
  { title: 'Tuna Avocado Crunch Bowl', slot: 'Lunch', time: '7 min', tags: ['High protein', 'No cook'], ingredients: ['1 can tuna in water, drained', '1/2 avocado', '1 cup shredded cabbage', '1/2 cucumber, diced', '1 tbsp olive oil', 'Juice of 1/2 lemon'], steps: ['Mash the avocado with the lemon and oil.', 'Fold in the tuna.', 'Serve over the cabbage and cucumber.'], swap: 'Use canned salmon or a cup of chickpeas.' },
  { title: 'Kefir Overnight Oats', slot: 'Breakfast', time: '5 min prep', tags: ['High fiber', 'Make ahead'], ingredients: ['1/2 cup rolled oats', '3/4 cup plain kefir', '1 tbsp chia seeds', '1/2 scoop vanilla protein', '1/2 banana, sliced'], steps: ['Stir the oats, kefir, chia and protein in a jar.', 'Refrigerate overnight.', 'Top with banana in the morning.'], swap: 'No kefir? Use yogurt thinned with a little milk.' },
  { title: 'Garlic Shrimp & Zucchini', slot: 'Dinner', time: '15 min', tags: ['High protein', 'Low carb'], ingredients: ['12 oz shrimp, peeled', '2 zucchini, ribboned or sliced', '3 garlic cloves, minced', '1 tbsp olive oil', 'Juice of 1/2 lemon', 'Pinch of chili flakes'], steps: ['Pat the shrimp dry and season.', 'Sear in hot oil for 2 minutes per side and set aside.', 'Cook the garlic and zucchini for 3 minutes.', 'Return the shrimp and finish with lemon and chili.'], swap: 'Serve over 1/2 cup cooked rice if you trained today.' },
  { title: 'Salmon & Asparagus Foil Packs', slot: 'Dinner', time: '22 min', tags: ['Omega-3', 'Easy cleanup'], ingredients: ['2 salmon fillets', '1 bunch asparagus', '1 tbsp olive oil', '1 lemon, sliced', '1 tbsp fresh dill'], steps: ['Heat the oven to 400°F (200°C).', 'Divide the asparagus between 2 sheets of foil and top with salmon.', 'Add oil, lemon and dill and seal loosely.', 'Bake 14-16 minutes until the fish flakes.'], swap: 'Green beans work in place of asparagus.' },
  { title: 'Lentil & Roasted Veg Bowl', slot: 'Lunch', time: '25 min', tags: ['High fiber', 'Plant-based'], ingredients: ['1 cup cooked lentils', '1 cup cubed sweet potato', '1 cup cauliflower florets', '1 tbsp olive oil', '2 tbsp tahini', 'Juice of 1/2 lemon'], steps: ['Roast the vegetables with the oil at 425°F (220°C) for 20 minutes.', 'Whisk tahini, lemon and 2 tbsp water into a sauce.', 'Serve the vegetables over the lentils with the sauce.'], swap: 'Add a boiled egg for extra protein.' },
  { title: 'Cottage Cheese Berry Pancakes', slot: 'Breakfast', time: '12 min', tags: ['High protein'], ingredients: ['1/2 cup cottage cheese', '2 eggs', '1/3 cup rolled oats', '1/2 tsp cinnamon', '1/2 cup berries'], steps: ['Blend everything except the berries until smooth.', 'Cook small pancakes in a lightly oiled pan, 2 minutes per side.', 'Top with the berries.'], swap: 'Make a double batch and toast them on busy mornings.' },
  { title: 'Chicken Lettuce Wraps', slot: 'Lunch', time: '15 min', tags: ['High protein', 'Low carb'], ingredients: ['1 lb ground chicken', '1 tbsp sesame oil', '2 tbsp low-sodium soy sauce', '1 tsp grated ginger', '1 carrot, grated', '1 head butter lettuce'], steps: ['Brown the chicken in the sesame oil.', 'Add ginger and soy sauce and cook for 2 minutes.', 'Stir in the carrot and spoon into lettuce cups.'], swap: 'Use crumbled firm tofu for a plant version.' },
  { title: 'Beef & Broccoli Stir-Fry', slot: 'Dinner', time: '18 min', tags: ['High protein', 'Iron'], ingredients: ['12 oz lean sirloin, thinly sliced', '3 cups broccoli', '2 garlic cloves', '2 tbsp low-sodium soy sauce', '1 tsp grated ginger', '1 tbsp olive oil'], steps: ['Sear the beef in hot oil for 2 minutes and set aside.', 'Add broccoli and 3 tbsp water, cover for 3 minutes.', 'Add garlic, ginger and soy sauce, return the beef and toss.'], swap: 'Serve with 1/2 cup brown rice.' },
  { title: 'Smoky Black Bean Tacos', slot: 'Dinner', time: '15 min', tags: ['High fiber', 'Plant-based'], ingredients: ['1 can black beans, rinsed', '1 tsp smoked paprika', '4 small corn tortillas', '1 cup shredded cabbage', '1/2 avocado', '1 lime'], steps: ['Warm the beans with paprika and a splash of water, mashing lightly.', 'Toast the tortillas in a dry pan.', 'Fill with beans, cabbage and avocado and squeeze over the lime.'], swap: 'Add grilled chicken or shrimp.' },
  { title: 'Green Protein Smoothie', slot: 'Breakfast', time: '4 min', tags: ['High protein', 'On the go'], ingredients: ['1 scoop vanilla protein', '1 cup spinach', '1/2 frozen banana', '1 tbsp peanut butter', '1 cup milk of choice'], steps: ['Blend for 45 seconds.', 'Drink slowly. Smoothies fill you up more when you take your time.'], swap: 'Swap the banana for 1/2 cup frozen cauliflower to cut sugar.' },
  { title: 'Mediterranean Chickpea Salad', slot: 'Lunch', time: '10 min', tags: ['High fiber', 'No cook'], ingredients: ['1 can chickpeas, rinsed', '1 cucumber, diced', '1 cup cherry tomatoes', '1/4 cup feta', '1 tbsp olive oil', '1 tbsp red wine vinegar'], steps: ['Combine everything in a big bowl.', 'Rest for 5 minutes so the flavors mix.', 'Keeps 3 days in the fridge.'], swap: 'Top with tuna to double the protein.' },
  { title: 'Turkey-Stuffed Peppers', slot: 'Dinner', time: '40 min', tags: ['High protein', 'Family meal'], ingredients: ['4 bell peppers, halved', '1 lb ground turkey', '1 cup cooked brown rice', '1 cup crushed tomatoes', '1 tsp cumin', '1/2 cup shredded cheese'], steps: ['Heat the oven to 400°F (200°C).', 'Brown the turkey with the cumin. Stir in the rice and tomatoes.', 'Fill the peppers, cover with foil and bake for 25 minutes.', 'Uncover, add the cheese and bake 5 more minutes.'], swap: 'Use cauliflower rice for a lighter version.' },
  { title: 'Smoked Salmon Egg Toast', slot: 'Breakfast', time: '9 min', tags: ['High protein', 'Omega-3'], ingredients: ['1 slice whole grain bread', '2 eggs', '2 oz smoked salmon', '2 tbsp cottage cheese', 'Black pepper and dill'], steps: ['Toast the bread and spread with cottage cheese.', 'Cook the eggs how you like them.', 'Layer with salmon, eggs, pepper and dill.'], swap: 'Watching your sodium? Use sliced turkey breast.' },
  { title: 'Miso Cod with Bok Choy', slot: 'Dinner', time: '20 min', tags: ['High protein', 'Fermented'], ingredients: ['2 cod fillets', '1 tbsp white miso', '1 tsp honey', '1 tsp grated ginger', '2 heads baby bok choy', '1 tsp sesame oil'], steps: ['Mix the miso, honey and ginger and brush over the cod.', 'Broil 8-10 minutes until it flakes.', 'Sauté the bok choy in the sesame oil for 4 minutes and serve alongside.'], swap: 'Any firm white fish works.' },
  { title: 'Chicken, Kraut & Potato Plate', slot: 'Lunch', time: '12 min', tags: ['Fermented', 'High protein'], ingredients: ['1 cooked chicken breast, sliced', '1/3 cup sauerkraut (refrigerated kind)', '1 cup cooked and cooled baby potatoes', '1 tsp mustard', '2 cups arugula'], steps: ['Plate the arugula, potatoes and chicken.', 'Add the kraut cold so the live cultures survive.', 'Dress with mustard thinned with a little olive oil.'], swap: 'Kimchi works too if you like heat.' },
  { title: 'Tofu Veggie Curry', slot: 'Dinner', time: '25 min', tags: ['Plant-based', 'High fiber'], ingredients: ['14 oz firm tofu, cubed', '2 cups mixed vegetables', '1/2 can light coconut milk', '1 tbsp curry powder', '1 tbsp olive oil', '1 cup spinach'], steps: ['Brown the tofu in the oil for 6 minutes.', 'Add the vegetables and curry powder for 3 minutes.', 'Pour in the coconut milk and simmer for 10 minutes. Stir in the spinach.'], swap: 'Use chicken thighs instead of tofu.' },
  { title: 'Veggie Egg Muffins', slot: 'Breakfast', time: '25 min', tags: ['Make ahead', 'High protein'], ingredients: ['8 eggs', '1 cup chopped peppers and onion', '1 cup spinach, chopped', '1/3 cup shredded cheese', 'Salt and pepper'], steps: ['Heat the oven to 350°F (175°C) and oil a 12-cup muffin tin.', 'Whisk the eggs and stir in everything else.', 'Bake 18-20 minutes. Three muffins are one serving.'], swap: 'Freeze the extras for up to 2 months.' },
];

const GUT_FOODS = [
  { title: 'Cooled potatoes or rice', how: 'Cook it, chill it, then reheat gently. Cooling creates resistant starch, which your gut bacteria feed on.' },
  { title: 'Plain kefir or yogurt', how: 'Have 1/2 cup today. Look for "live and active cultures" and no added sugar.' },
  { title: 'A cup of berries', how: 'Fresh or frozen. About 4-8g of fiber per cup for very little sugar.' },
  { title: 'Sauerkraut or kimchi', how: 'Two forkfuls next to lunch or dinner. Buy it from the fridge section, not the shelf.' },
  { title: 'Half an avocado', how: 'Around 5g of fiber plus fats that keep you full until the next meal.' },
  { title: 'Lentils or beans', how: '1/2 cup is plenty. Rinse canned beans well to cut down the gas.' },
  { title: 'Two kiwis', how: 'One of the best foods for staying regular. Eat them any time of day.' },
  { title: 'Cooked onion, garlic or leek', how: 'Use one in tonight\'s dinner. They feed the good bacteria. Sensitive stomach? Use the green tops only.' },
  { title: 'Oats', how: '1/2 cup dry. The beta-glucan fiber helps with fullness and cholesterol.' },
  { title: 'Ground flaxseed', how: 'Stir 1 tbsp into yogurt or oats and drink a full glass of water with it.' },
  { title: 'Two different greens', how: 'Mix spinach and arugula, or kale and cabbage. Variety matters as much as quantity.' },
  { title: 'A handful of almonds or walnuts', how: 'About 1 oz. Fiber, healthy fats and a snack that actually holds you.' },
  { title: 'Miso soup', how: 'Stir 1 tbsp miso into hot, not boiling, water. Skip it if you are limiting salt.' },
  { title: 'An apple or pear with the skin', how: 'Most of the fiber sits in or just under the skin.' },
  { title: 'Five colors in one day', how: 'Count them: red pepper, carrot, greens, blueberries, purple cabbage.' },
];

const EVENINGS = [
  { title: 'Chamomile & Legs Up', steps: ['Make a cup of chamomile tea.', 'Lie down with your legs up the wall for 5 minutes.', 'Put your phone to charge outside the bedroom.'] },
  { title: 'Golden Milk Night', steps: ['Warm 6oz milk with 1/4 tsp turmeric and a pinch of cinnamon.', 'Dim the lights an hour before bed.', 'Write down the one thing you did well today.'] },
  { title: '4-7-8 Breathing', steps: ['Breathe in for 4, hold for 7, out for 8.', 'Repeat 4 times sitting on the bed.', 'Lights out at the same time as last night.'] },
  { title: 'Warm Shower Reset', steps: ['Take a warm shower about an hour before bed.', 'Massage your thighs and calves with lotion, always toward the heart.', 'Keep the bedroom cool: 65-68°F (18-20°C).'] },
  { title: 'Belly Massage', steps: ['Lie on your back with your knees bent.', 'With light pressure, make slow clockwise circles around your navel for 3 minutes.', 'Finish with 5 deep belly breaths.'] },
  { title: 'Tomorrow, Sorted', steps: ['Set out the ingredients for tomorrow\'s shot.', 'Lay out your workout clothes.', 'Read or stretch for 10 minutes, no screens.'] },
  { title: 'Gentle Stretch', steps: ['Child\'s pose for 1 minute.', 'Knees to chest for 1 minute.', 'Lying twist, 1 minute per side.'] },
];

const FOCUS = {
  bloat: [
    'Eat one meal today at half your usual speed. Swallowed air is a common cause of bloating.',
    'Skip the straw, gum and fizzy drinks today and see how your belly feels tonight.',
    'Walk for 10 minutes right after your biggest meal.',
    'Check labels for sorbitol, xylitol and inulin. They cause gas for a lot of people.',
    'Write down what you ate before your last bloated day. Look for the repeat offender.',
    'Salt check: restaurant and packaged food can hold water on you for a day or two.',
  ],
  plateau: [
    'Take your waist measurement today. The tape often moves when the scale does not.',
    'Measure your cooking oil with a spoon. One free pour can be 200+ extra calories.',
    'Add 1,500 steps to your normal day, split into two short walks.',
    'Put protein on your plate first, then vegetables, then the rest.',
    'Liquid calories count. Swap one drink for water or unsweetened tea.',
    'A stall of 2-3 weeks is normal. Finish this week before you change anything.',
  ],
  cravings: [
    'When a craving hits, set a timer for 10 minutes and drink a glass of water. Most pass.',
    'Have protein at breakfast. It is the easiest way to quiet the 4 PM snack attack.',
    'Keep the trigger food out of sight today, or out of the house.',
    'Plan your treat instead of fighting it: pick one, plate it, sit down, enjoy it.',
    'Short sleep raises hunger. Protect tonight\'s bedtime.',
    'Ask: am I hungry, tired, bored or stressed? Only one of those needs food.',
  ],
  tone: [
    'Squeeze your glutes for 3 seconds at the top of every stair today.',
    'Massage your thighs upward for 3 minutes after the shower. Skin looks smoother when it is hydrated.',
    'On every sit-to-stand today, lower yourself slowly for 3 seconds.',
    'Protein after your workout helps build the muscle that fills out soft skin.',
    'Take the same photo, same light, same spot. Legs change slowly and photos catch it.',
    'Heavier is fine: hold two water bottles during today\'s workout.',
  ],
};

export const LESSONS = [
  { title: 'Your gut and the 7X method', mins: 2, body: ['Trillions of bacteria live in your gut. Some help you digest fiber and keep the gut wall healthy, and they grow when you feed them plants and fermented foods. A diet of mostly ultra-processed food does the opposite.', 'The seven daily actions are built around that: a shot, protein, a gut food, water, movement, a night without snacking, and sleep. Each one makes the others easier.', 'You do not need 7 out of 7 every day. A week of 5s beats one perfect Monday and four days off.'], action: 'Pick the two levers that feel easiest and do not miss them this week.' },
  { title: 'Why bloating happens', mins: 2, body: ['Most bloating comes from gas, water or a slow gut, not fat. Fast eating, fizzy drinks, big salty meals and a sudden jump in fiber are the usual suspects.', 'That is why this plan raises fiber step by step. If you feel more gas this week, stay at the same amount for a few days and drink more water.'], action: 'Log your bloating every evening. In two weeks you will see your own pattern.' },
  { title: 'The 30-plant week', mins: 2, body: ['In a large study of people\'s gut bacteria, those who ate more than 30 different plants a week had a more varied gut than those who ate 10 or fewer. Variety seems to matter more than any single superfood.', 'It is easier than it sounds. Herbs, spices, nuts, seeds, beans, coffee and tea all count. A bean soup with five vegetables and two herbs is already eight.'], action: 'Open the Plant Counter on the Today tab and see how many you reach this week.' },
  { title: 'Protein: the anchor of every meal', mins: 2, body: ['After 40 we lose muscle faster, and muscle is what keeps you strong and firm. Protein protects it while you lose weight, and it fills you up more than carbs or fat.', 'A palm-sized portion at each meal is a good place to start: eggs, yogurt, chicken, fish, tofu, beans.'], action: 'Look at yesterday\'s breakfast. Where was the protein? Fix that one meal first.' },
  { title: 'The overnight kitchen break', mins: 2, body: ['Closing the kitchen for 12-13 hours sounds strict, but most of it is sleep. It works mainly because it removes late-night snacking.', 'It is not for everyone. If you have diabetes, take blood sugar medication, are pregnant, or have had an eating disorder, skip this lever and talk to your doctor.'], action: 'Choose your closing time and brush your teeth right after. It is a surprisingly strong signal.' },
  { title: 'Strength beats sweat', mins: 2, body: ['Cardio burns calories while you do it. Strength work changes your shape, protects your bones and makes daily life easier.', 'As for cellulite: it is normal, nearly all women have it, and nothing erases it. Stronger glutes and thighs, steady weight and hydrated skin can make it look smoother.'], action: 'Repeat your favorite workout this week and add one round.' },
  { title: 'What to do when the scale stops', mins: 2, body: ['Your weight can move 2-4 lbs in a day from salt, hormones and digestion. One number tells you very little, so look at the trend over three weeks.', 'If it is truly flat, check the quiet extras first: oils, drinks, bites while cooking, weekend meals. Then add steps before you cut food.'], action: 'Open the Progress tab and compare your waist to your first measurement.' },
  { title: 'Eating out without undoing the week', mins: 2, body: ['One dinner never ruined a week. The "I already blew it" weekend does.', 'Look at the menu before you go, order protein and a vegetable first, and decide on bread, wine or dessert. Pick one, and enjoy it.'], action: 'Before your next meal out, decide your one thing in advance.' },
  { title: 'Your new normal', mins: 2, body: ['Maintenance is not a finish line. It is your easiest version of these habits, done most days. Keep three anchors for good: a protein breakfast, a daily walk, and plenty of plants.', 'When you finish day 60, run it again at a higher level, or keep your anchors and come back for two weeks whenever you feel yourself drifting.'], action: 'Write your three anchors down and put them on the fridge.' },
];

export const QUICK_FIXES = [
  { id: 'bloated', label: 'I feel bloated', icon: '🎈', mins: 15, steps: ['Loosen your waistband and sit or stand tall.', 'Walk slowly for 10 minutes, even around the house.', 'Lie down and make light clockwise circles on your belly for 2 minutes.', 'Sip warm ginger or peppermint tea.'], note: 'No fizzy drinks until tomorrow. See a doctor if bloating lasts more than 3 weeks, or comes with weight loss, vomiting or blood.' },
  { id: 'craving', label: 'I want something sweet', icon: '🍪', mins: 10, steps: ['Drink a full glass of cold water.', 'Leave the kitchen and set a 10-minute timer.', 'Still want it? Have protein first: yogurt, cheese or a boiled egg.', 'Then have a small portion on a plate, sitting down.'], note: 'If this happens every afternoon, your lunch probably needs more protein.' },
  { id: 'stuck', label: 'I am constipated', icon: '🧱', mins: 10, steps: ['Drink a big glass of warm water.', 'Walk for 10 minutes.', 'Put your feet on a small stool when you sit on the toilet.', 'Eat 2 kiwis or 4 prunes today.'], note: 'See a doctor for severe pain, blood, or if nothing changes in a week.' },
  { id: 'tired', label: 'I have no energy', icon: '🪫', mins: 10, steps: ['Go outside, or to your brightest window, for 5 minutes.', 'Drink a glass of water.', 'Do 10 slow sit-to-stands from a chair.', 'Eat something with protein within the hour.'], note: 'Choose the Gentle workout today. Showing up counts.' },
  { id: 'scale', label: 'The scale went up', icon: '⚖️', mins: 3, steps: ['Breathe. Gaining 2 lbs of fat overnight does not happen.', 'Think back: salty meal, hard workout, period, late dinner?', 'Drink water and keep today\'s plan exactly as it is.', 'Weigh yourself again in 3 days, in the morning.'], note: 'Your waist and your photos tell the story better than one morning.' },
  { id: 'slipped', label: 'I fell off the plan', icon: '🫶', mins: 1, steps: ['Do not start over. Pick up on the day you left.', 'Choose one lever and do it in the next 10 minutes.', 'Make your next meal a protein-first meal.'], note: 'Missing days is part of doing 60 of them. Coming back is the skill.' },
];

const EX = {
  march: { name: 'March in Place', cue: 'Stand tall, lift your knees and swing your arms.', easy: 'March sitting on a chair.' },
  squat: { name: 'Chair Squats', cue: 'Sit back until you touch the chair, then drive up through your heels.', easy: 'Use your hands on your thighs to help you up.' },
  bridge: { name: 'Glute Bridges', cue: 'On your back, feet flat. Lift your hips and squeeze for 2 seconds.', easy: 'Lift only halfway.' },
  kickback: { name: 'Standing Kickbacks', cue: 'Hold a chair. Press one leg straight back. Switch halfway.', easy: 'Tap your toe behind you instead of lifting.' },
  sideleg: { name: 'Side Leg Raises', cue: 'Hold a chair and lift one leg to the side, toes forward. Switch halfway.', easy: 'Make the movement smaller.' },
  lunge: { name: 'Reverse Lunges', cue: 'Step back, lower gently, push through the front heel. Alternate legs.', easy: 'Hold a chair and take a short step.' },
  sumo: { name: 'Sumo Squats', cue: 'Wide stance, toes out. Lower slowly with knees over toes.', easy: 'Go a quarter of the way down.' },
  calf: { name: 'Calf Raises', cue: 'Rise onto your toes, pause, lower slowly.', easy: 'Hold a wall for balance.' },
  pushup: { name: 'Wall Push-Ups', cue: 'Hands on the wall, body straight. Bend your elbows and push away.', easy: 'Stand closer to the wall.' },
  birddog: { name: 'Bird Dog', cue: 'On hands and knees, extend the opposite arm and leg. Alternate slowly.', easy: 'Extend only the leg.' },
  deadbug: { name: 'Heel Taps', cue: 'On your back, knees up. Lower one heel to tap the floor. Keep your back flat.', easy: 'Keep the other foot on the floor.' },
  plank: { name: 'Forearm Plank', cue: 'Elbows under shoulders, belly tight, keep breathing.', easy: 'Drop your knees or plank against a counter.' },
  clam: { name: 'Clamshells', cue: 'On your side with knees bent, open the top knee. Switch halfway.', easy: 'Rest your head on your arm and go slowly.' },
  row: { name: 'Bent-Over Rows', cue: 'Lean forward with a flat back and pull two water bottles to your ribs.', easy: 'Do it without weight and squeeze your shoulder blades.' },
  stepup: { name: 'Step-Ups', cue: 'Use the bottom stair. Push through the whole foot. Alternate legs.', easy: 'Hold the railing.' },
  twist: { name: 'Standing Twists', cue: 'Feet planted, rotate your ribs side to side.', easy: 'Do it sitting down.' },
  catcow: { name: 'Cat-Cow', cue: 'On hands and knees, round then arch your back with your breath.', easy: 'Do it sitting with hands on your knees.' },
  child: { name: 'Child\'s Pose', cue: 'Sit back on your heels, arms long, breathe into your belly.', easy: 'Put a pillow under your hips.' },
  knees: { name: 'Knees to Chest', cue: 'On your back, hug both knees and rock gently.', easy: 'One knee at a time.' },
  twistlie: { name: 'Lying Twist', cue: 'Drop both knees to one side. Switch halfway.', easy: 'Put a pillow between your knees.' },
  hip: { name: 'Hip Flexor Stretch', cue: 'Half-kneeling, shift your weight forward. Switch halfway.', easy: 'Do it standing in a split stance.' },
  bounce: { name: 'Gentle Bounces', cue: 'Bounce softly through your heels with loose shoulders.', easy: 'Heels up and down without leaving the floor.' },
};

const WORKOUTS = {
  legs: { title: 'Legs & Glutes', area: 'Thighs, glutes', moves: ['squat', 'bridge', 'sideleg', 'kickback', 'sumo', 'lunge'] },
  core: { title: 'Core & Posture', area: 'Belly, back', moves: ['deadbug', 'birddog', 'pushup', 'plank', 'row', 'twist'] },
  full: { title: 'Full Body Burn', area: 'Head to toe', moves: ['march', 'squat', 'row', 'stepup', 'pushup', 'bridge'] },
  flow: { title: 'De-Bloat Flow', area: 'Stretch, digestion', moves: ['catcow', 'child', 'knees', 'twistlie', 'hip', 'bounce'] },
  walk: { title: 'Interval Walk', area: 'Cardio, digestion' },
};

const WEEK_PATTERN = ['legs', 'walk', 'core', 'flow', 'full', 'walk', 'flow'];
const TIMING = { gentle: [30, 30], moderate: [40, 20], active: [45, 15] };

export const buildWorkout = (day, level) => {
  const kind = WEEK_PATTERN[(day - 1) % 7];
  const base = WORKOUTS[kind];
  const phase = getPhase(day);
  const steps = [];

  if (kind === 'walk') {
    const rounds = { gentle: 3, moderate: 4, active: 5 }[level] + (phase.id === 3 ? 1 : 0);
    steps.push({ type: 'work', name: 'Warm-Up Walk', cue: 'Easy pace, shoulders relaxed. Indoors or outdoors.', secs: 120 });
    for (let i = 0; i < rounds; i++) {
      steps.push({ type: 'work', name: `Brisk Walk ${i + 1} of ${rounds}`, cue: 'Fast enough that talking takes effort.', secs: 60 });
      steps.push({ type: 'rest', name: 'Easy Walk', cue: 'Slow down and catch your breath.', secs: 90 });
    }
    steps.push({ type: 'work', name: 'Cool Down', cue: 'Slow walk with deep breaths.', secs: 60 });
  } else {
    const [work, rest] = kind === 'flow' ? [50, 10] : TIMING[level];
    const count = phase.id === 1 ? 4 : phase.id === 3 ? 6 : 5;
    const rounds = kind === 'flow' ? 1 : level === 'gentle' && phase.id === 1 ? 1 : phase.id === 3 && level === 'active' ? 3 : 2;
    const moves = kind === 'flow' ? base.moves : base.moves.slice(0, count);
    if (kind !== 'flow') steps.push({ type: 'work', name: 'Warm-Up', cue: 'March, roll your shoulders and circle your hips.', secs: 60 });
    for (let r = 0; r < rounds; r++) {
      moves.forEach((m, i) => {
        const ex = EX[m];
        steps.push({ type: 'work', name: ex.name, cue: level === 'gentle' ? `${ex.cue} ${ex.easy}` : ex.cue, easy: ex.easy, secs: work, round: rounds > 1 ? `Round ${r + 1} of ${rounds}` : null });
        if (!(r === rounds - 1 && i === moves.length - 1)) steps.push({ type: 'rest', name: 'Rest', cue: 'Shake it out and breathe.', secs: rest });
      });
    }
    steps.push({ type: 'work', name: 'Cool Down', cue: 'Stretch whatever worked hardest. Breathe slowly.', secs: 45 });
  }
  const mins = Math.round(steps.reduce((s, x) => s + x.secs, 0) / 60);
  return { kind, title: base.title, area: base.area, steps, mins, moves: [...new Set(steps.filter(s => s.type === 'work' && !/^(Warm-Up|Cool Down)$/.test(s.name)).map(s => s.name.replace(/ \d+ of \d+$/, '')))] };
};

export const getPhase = (day) => PHASES.find(p => day <= p.end) || PHASES[3];

export const getLessonIndex = (day) => Math.min(Math.floor((day - 1) / 7), LESSONS.length - 1);

export const getWaterTarget = (profile, units, careful) => {
  const weight = Number(profile?.weight) || (units === 'metric' ? 75 : 165);
  const lbs = units === 'metric' ? weight / 0.453592 : weight;
  const oz = careful ? 64 : Math.min(Math.max(Math.round(lbs / 2 / 8) * 8, 64), 96);
  return { glasses: oz / 8, label: units === 'metric' ? `${(oz * 0.0295735).toFixed(1)} L` : `${oz} oz` };
};

const formatHour = (h) => {
  const hour = ((h % 24) + 24) % 24;
  return `${hour % 12 === 0 ? 12 : hour % 12} ${hour < 12 ? 'AM' : 'PM'}`;
};

export const getWindow = (day, setup) => {
  const hours = setup.careful ? 12 : getPhase(day).fast;
  return { hours, close: formatHour(setup.breakfast - hours), open: formatHour(setup.breakfast) };
};

export const getDayPlan = (day, setup) => {
  const phase = getPhase(day);
  const pool = SHOTS.filter(s => s.phases.includes(phase.id) && (!setup.careful || s.gentle));
  return {
    phase,
    shot: pool[(day - phase.start) % pool.length],
    meal: MEALS[(day - 1) % MEALS.length],
    gutFood: GUT_FOODS[(day - 1) % GUT_FOODS.length],
    workout: buildWorkout(day, setup.level),
    evening: EVENINGS[(day - 1) % EVENINGS.length],
    window: getWindow(day, setup),
    focus: FOCUS[setup.goal][(day - 1) % FOCUS[setup.goal].length],
  };
};

export const MILESTONES = [
  { id: 'd1', icon: '🌱', label: 'First day', test: s => s.daysDone >= 1 },
  { id: 'd7', icon: '🌿', label: 'Reset complete', test: s => s.daysDone >= 7 },
  { id: 'w5', icon: '💪', label: '5 workouts', test: s => s.workouts >= 5 },
  { id: 'p7', icon: '⭐', label: 'First 7/7 day', test: s => s.perfect >= 1 },
  { id: 'd21', icon: '🦋', label: 'Rebuild complete', test: s => s.daysDone >= 21 },
  { id: 'w20', icon: '🏋️', label: '20 workouts', test: s => s.workouts >= 20 },
  { id: 'd45', icon: '🔥', label: 'Accelerate complete', test: s => s.daysDone >= 45 },
  { id: 'd60', icon: '👑', label: '60 days done', test: s => s.daysDone >= 60 },
];

export const CHECKIN_FIELDS = [
  { id: 'bloat', label: 'Bloating', options: ['None', 'A little', 'Medium', 'A lot'], goodLow: true },
  { id: 'digestion', label: 'Digestion', options: ['Poor', 'So-so', 'Good', 'Great'], goodLow: false },
  { id: 'cravings', label: 'Cravings', options: ['None', 'A few', 'Strong', 'Constant'], goodLow: true },
  { id: 'energy', label: 'Energy', options: ['Very low', 'Low', 'Good', 'Great'], goodLow: false },
  { id: 'mood', label: 'Mood', options: ['Low', 'So-so', 'Good', 'Great'], goodLow: false },
];

export const PLANT_GOAL = 30;
export const PLANTS = [
  { group: 'Vegetables', items: ['Spinach', 'Kale', 'Broccoli', 'Cauliflower', 'Cabbage', 'Carrot', 'Tomato', 'Cucumber', 'Zucchini', 'Bell pepper', 'Onion', 'Garlic', 'Leek', 'Sweet potato', 'Potato', 'Mushrooms', 'Asparagus', 'Beet', 'Arugula', 'Lettuce', 'Green beans', 'Celery'] },
  { group: 'Fruit', items: ['Berries', 'Strawberries', 'Apple', 'Banana', 'Kiwi', 'Orange', 'Lemon', 'Avocado', 'Pear', 'Grapes', 'Pineapple', 'Melon'] },
  { group: 'Beans & grains', items: ['Black beans', 'White beans', 'Chickpeas', 'Lentils', 'Tofu or edamame', 'Oats', 'Brown rice', 'Quinoa', 'Corn', 'Whole wheat'] },
  { group: 'Nuts & seeds', items: ['Almonds', 'Walnuts', 'Peanuts', 'Cashews', 'Chia', 'Flaxseed', 'Pumpkin seeds', 'Sesame or tahini'] },
  { group: 'Herbs, spices & drinks', items: ['Mint', 'Parsley', 'Basil', 'Cilantro', 'Dill', 'Oregano', 'Ginger', 'Turmeric', 'Cinnamon', 'Cumin', 'Coffee', 'Green tea', 'Olive oil'] },
];

export { SHOTS, MEALS, EX };
