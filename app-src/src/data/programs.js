import { EX } from './accelerator';

const session = (title, area, moves, { work = 40, rest = 20, rounds = 2 } = {}) => {
  const steps = [{ type: 'work', name: 'Warm-Up', cue: 'March in place, roll your shoulders and circle your hips.', secs: 60 }];
  for (let r = 0; r < rounds; r++) {
    moves.forEach((m, i) => {
      const ex = EX[m] || BODY_EX[m];
      steps.push({ type: 'work', name: ex.name, cue: ex.cue, easy: ex.easy, secs: work, round: rounds > 1 ? `Round ${r + 1} of ${rounds}` : null });
      if (!(r === rounds - 1 && i === moves.length - 1)) steps.push({ type: 'rest', name: 'Rest', cue: 'Shake it out and breathe.', secs: rest });
    });
  }
  steps.push({ type: 'work', name: 'Cool Down', cue: 'Stretch whatever worked hardest. Breathe slowly.', secs: 45 });
  return { title, area, steps, mins: Math.round(steps.reduce((s, x) => s + x.secs, 0) / 60), moves: moves.map(m => (EX[m] || BODY_EX[m]).name) };
};

const BODY_EX = {
  dips: { name: 'Chair Dips', cue: 'Hands on the edge of a sturdy chair against a wall. Bend your elbows straight back and push up.', easy: 'Keep your knees bent and go down a little.' },
  curl: { name: 'Bicep Curls', cue: 'Curl two water bottles to your shoulders. Lower slowly.', easy: 'Use lighter bottles or one arm at a time.' },
  circles: { name: 'Arm Circles', cue: 'Arms out to the sides, small circles. Change direction halfway.', easy: 'Drop your arms a little lower.' },
  tricep: { name: 'Tricep Kickbacks', cue: 'Lean forward, elbows by your ribs, and straighten your arms behind you.', easy: 'Do it without weight.' },
  chintuck: { name: 'Chin Tucks', cue: 'Sit tall and glide your chin straight back. Hold for 3 seconds.', easy: 'Do it lying on your back.' },
  neckreach: { name: 'Ceiling Reach', cue: 'Look up, press your tongue to the roof of your mouth and hold for 5 seconds. Release slowly.', easy: 'Tilt your head only halfway.' },
};

const BODY_SESSIONS = [
  ['Arms', 'Upper arms', ['pushup', 'tricep', 'curl', 'circles']],
  ['Belly', 'Deep core', ['deadbug', 'birddog', 'bridge', 'plank']],
  ['Legs & Glutes', 'Thighs, glutes', ['squat', 'kickback', 'sumo', 'bridge']],
  ['Chin & Neck', 'Posture, neck', ['chintuck', 'neckreach', 'row'], { work: 30, rest: 15 }],
];

export const getBodySession = (day) => {
  const [title, area, moves, timing] = BODY_SESSIONS[(day - 1) % BODY_SESSIONS.length];
  return session(title, area, moves, timing);
};

// ---- Goodbye Cellulite in 21 Days -----------------------------------------

const CIRCUITS = [
  ['Glute Builder', 'Glutes, back of thighs', ['bridge', 'kickback', 'squat', 'clam']],
  ['Thigh Sculpt', 'Inner and outer thighs', ['sumo', 'sideleg', 'lunge', 'calf']],
  ['Move & Drain', 'Circulation, hips', ['march', 'bounce', 'stepup', 'hip']],
];

const SKIN_STEPS = [
  { title: 'Dry Brushing', steps: ['On dry skin, brush from your ankles up to your hips with long, light strokes.', 'Do 5 passes on each area, then shower and moisturize. Skip broken skin and varicose veins.'] },
  { title: 'Coffee Scrub', steps: ['Mix 1/4 cup used coffee grounds, 2 tbsp olive oil and 1 tbsp sugar.', 'In the shower, massage your thighs and glutes in circles for 2 minutes. Rinse well, oil makes the floor slippery.'] },
  { title: 'Knuckle Massage', steps: ['Warm a little oil in your hands.', 'Make loose fists and roll your knuckles up each thigh for 2 minutes. Firm, never painful.'] },
  { title: 'Cool Rinse & Cream', steps: ['End your shower with 30 seconds of cool water on your legs.', 'While your skin is still damp, apply a generous layer of moisturizer.'] },
];

const FOOD_STEPS = [
  'Have a palm of protein at every meal today. Muscle under the skin is what smooths the look of it.',
  'Eat a vitamin C food, such as kiwi, strawberries or bell pepper. Your body needs it to make collagen.',
  'Swap one salty packaged food for a fresh one. Less salt means less puffiness.',
  'Drink one extra glass of water with lunch and one mid-afternoon.',
  'Add one tablespoon of nuts or seeds to a meal.',
  'Skip alcohol today. It dries the skin and disturbs sleep.',
  'Eat two colors of vegetables at dinner.',
];

export const CELLULITE_DAYS = 21;
export const getCelluliteDay = (day) => {
  const week = Math.ceil(day / 7);
  const rest = day % 7 === 0;
  const [title, area, moves] = CIRCUITS[(day - 1) % CIRCUITS.length];
  return {
    week,
    weekName: ['Wake up the muscles', 'Build strength', 'Smooth & firm'][week - 1],
    workout: rest
      ? session('Stretch & Recover', 'Hips, legs', ['hip', 'catcow', 'knees', 'twistlie'], { work: 50, rest: 10, rounds: 1 })
      : session(title, area, moves, { work: [30, 40, 45][week - 1], rest: [25, 20, 15][week - 1] }),
    skin: SKIN_STEPS[(day - 1) % SKIN_STEPS.length],
    food: FOOD_STEPS[(day - 1) % FOOD_STEPS.length],
  };
};

// ---- Bonus guides ----------------------------------------------------------

export const GUIDES = {
  waist: {
    title: 'Runway Waist Formula', icon: '👗', tagline: 'Look and feel less puffy before a big day',
    sections: [
      { title: 'The 3-minute de-puff', intro: 'Do it in the morning or right before you get dressed.', steps: ['Stand tall and take 5 slow breaths, letting your belly expand and then drawing it in as you exhale.', 'Bounce gently on your heels for 1 minute.', 'Twist side to side with loose arms for 30 seconds.', 'Lie down and hug your knees to your chest for 1 minute.'] },
      { title: '48 hours before', steps: ['Cook at home: fish, chicken or eggs with rice or potatoes and cooked vegetables.', 'Leave out what usually bloats you. For many women that is beans, onions, sparkling drinks, chewing gum and sugar-free sweets.', 'Keep salt low and drink water normally. Cutting water does not help and can make you ill.', 'Walk for 15 minutes after lunch and dinner.'] },
      { title: '24 hours before', steps: ['Repeat the same simple meals. This is not the day for a new food.', 'Have peppermint or ginger tea after dinner.', 'Finish eating 3 hours before bed and sleep 7 to 8 hours.'] },
      { title: 'The day itself', steps: ['Have a normal breakfast with protein, such as eggs or yogurt with berries.', 'Do the 3-minute de-puff.', 'Eat a small meal before you leave, so you do not arrive starving.', 'Stand with your ribs over your hips. Posture changes your waistline in a second.'] },
    ],
    note: 'This reduces bloating and water retention for a day or two. It is not fat loss, and you do not need to skip meals.',
  },
  glow: {
    title: 'Youth Glow Masterclass', icon: '✨', tagline: 'Five short lessons for face, jaw and neck',
    sections: [
      { title: '1. The morning routine', steps: ['Rinse with lukewarm water or a gentle cleanser.', 'Apply moisturizer on damp skin, down to your neck and chest.', 'Finish with SPF 30 or higher, every day, even when it is cloudy.'] },
      { title: '2. The evening routine', steps: ['Remove makeup and sunscreen with a gentle cleanser.', 'Two or three nights a week, use a pea-sized amount of retinol. Start slowly, and skip it if you are pregnant or breastfeeding.', 'Seal with a rich moisturizer.'] },
      { title: '3. Jaw and neck', steps: ['With clean hands and a little oil, glide from chin to ear 10 times on each side.', 'Glide from collarbone to jaw with flat palms 10 times.', 'Do 10 chin tucks, holding each for 3 seconds.'] },
      { title: '4. What to eat', steps: ['Protein at every meal, because collagen is made from it.', 'Vitamin C daily: citrus, kiwi, berries or peppers.', 'Oily fish, walnuts or flaxseed a few times a week.'] },
      { title: '5. What to avoid', steps: ['Lemon juice or baking soda on your face. Both irritate the skin.', 'Scrubbing more than twice a week.', 'Smoking and tanning, the two fastest ways to age skin.'] },
    ],
    note: 'Sunscreen and retinol have the best evidence of anything here. Give them 12 weeks. Test new products on your inner arm first.',
  },
  desire: {
    title: 'Desire Tonic', icon: '🌹', tagline: 'A warm cacao and maca drink for your evenings',
    recipe: { ingredients: ['1 cup milk of your choice', '1 tbsp unsweetened cacao powder', '1/2 tsp maca powder', '1/4 tsp cinnamon', '1 tsp honey'], steps: ['Warm the milk without boiling it.', 'Whisk in the cacao, maca and cinnamon until smooth.', 'Add the honey and drink it slowly, an hour or two before bed.'] },
    sections: [
      { title: 'Make it a ritual', steps: ['Put the phone in another room.', 'Take a warm shower or play music you love.', 'Give yourself 20 minutes with nothing to do.'] },
      { title: 'For vaginal dryness', intro: 'A drink will not fix this one, but these do help.', steps: ['Use a water-based lubricant during sex.', 'Try a vaginal moisturizer two or three times a week.', 'Ask your doctor about low-dose vaginal estrogen. It is a common and effective treatment.'] },
    ],
    note: 'Small studies suggest maca may help desire, but the evidence is limited. Skip maca if you are pregnant, or have a thyroid or hormone-sensitive condition.',
  },
  coffee: {
    title: 'Bariatric Coffee', icon: '☕', tagline: 'A creamy decaf that closes the kitchen at night',
    recipe: { ingredients: ['1 cup hot decaf coffee', '1 scoop vanilla protein or collagen powder', '1/4 tsp cinnamon', 'Splash of milk'], steps: ['Let the coffee cool for 2 minutes so the powder does not clump.', 'Blend or whisk everything until creamy.', 'Drink it after dinner, in place of dessert.'] },
    sections: [
      { title: 'Why it helps', steps: ['The protein keeps you full, so late snacking is easier to skip.', 'Decaf matters. Regular coffee at night hurts your sleep, and poor sleep makes you hungrier the next day.', 'Same cup, same time every night: it tells your brain that eating is done.'] },
    ],
    note: 'No drink burns fat while you sleep. This one works by replacing dessert and night snacks. If decaf still keeps you awake, use rooibos tea. If you have kidney disease, ask your doctor before adding protein powder.',
  },
  cream: {
    title: 'Forbidden Youth Cream', icon: '🧴', tagline: 'A rich body butter you make in 10 minutes',
    recipe: { ingredients: ['1/2 cup shea butter', '2 tbsp jojoba or sweet almond oil', '1/2 tsp vitamin E oil'], steps: ['Melt the shea butter in a bowl over warm water.', 'Stir in the oils and let it cool in the fridge for 30 minutes.', 'Whip with a fork or mixer until fluffy and store it in a clean, dry jar.', 'Use within 2 months. Throw it away if the smell or color changes.'] },
    sections: [
      { title: 'How to use it', steps: ['Apply a small amount on damp skin after your shower: arms, belly, thighs, hands and nails.', 'Massage upwards for 1 to 2 minutes.', 'On the face, use it only at night and only if you do not break out easily.'] },
    ],
    note: 'It softens skin and makes fine, dry lines less visible. It does not rebuild collagen: for that, use daily sunscreen and retinol. Contains nut-derived oils. Test it on your inner arm first.',
  },
};
