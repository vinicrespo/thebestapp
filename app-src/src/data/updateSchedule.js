export const UPDATES = [
  // ===== DECEMBER 2026 =====
  {
    id: 'water-calculator', release: '2026-12-22', type: 'calculator',
    title: 'Water Intake Calculator', desc: 'How much water does YOUR body actually need? Find out in seconds.',
    icon: 'Droplets', iconColor: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100',
    content: {
      intro: 'Most people are chronically dehydrated without knowing it. Your ideal water intake depends on your weight, activity level, and climate. Use this calculator to find your personalized daily target.',
      inputs: [
        { id: 'weight', label: 'Your weight', unit: 'lbs', ph: '150' },
        { id: 'activity', label: 'Activity level', unit: '', ph: '', select: ['Sedentary', 'Light exercise', 'Moderate exercise', 'Very active'] },
      ],
      formula: 'water',
      resultLabel: 'Your daily water goal',
      tips: [
        'Drink a full glass right when you wake up',
        'Add lemon or cucumber for alkaline benefits',
        'Increase by 16oz on hot days or during exercise',
        'Set reminders every 2 hours if you forget to drink',
      ],
    },
  },
  {
    id: 'new-year-detox', release: '2026-12-29', type: 'challenge',
    title: 'New Year Detox', desc: '7-day alkaline reset to start the new year clean and energized.',
    icon: 'Sparkles', iconColor: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100',
    content: {
      intro: 'Start 2027 with a powerful 7-day alkaline detox. Each day focuses on a different aspect of cleansing — from hydration to gut reset. Simple, effective, and designed to pair with your AlkaLean protocol.',
      days: [
        { t: 'Hydration Flush', d: 'Drink 3L of lemon water throughout the day. No caffeine, no soda. Add a pinch of Himalayan salt to your morning glass for minerals.', tip: 'Set a timer every 90 minutes to drink a full glass.' },
        { t: 'Green Day', d: 'Every meal today includes at least 50% green vegetables. Spinach, kale, broccoli, cucumber, celery — raw or lightly steamed.', tip: 'Make a big batch of green soup for easy meals.' },
        { t: 'Sugar-Free Reset', d: 'Zero added sugar today. No fruit juice, honey, or sweeteners. Read labels carefully — sugar hides in sauces, bread, and dressings.', tip: 'If you crave something sweet, eat a small handful of raw almonds.' },
        { t: 'Gut Healing', d: 'Focus on fermented foods: sauerkraut, kimchi, apple cider vinegar in water. Take your AlkaLean shot with 1 tbsp ACV.', tip: 'Chew each bite 20-30 times to support digestion.' },
        { t: 'Movement Day', d: 'Walk for 45 minutes today. No intense exercise — gentle, steady movement to stimulate lymphatic drainage and circulation.', tip: 'Walk after meals to improve digestion and blood sugar.' },
        { t: 'Digital Detox', d: 'No phone for the first and last hour of your day. Use that time for stretching, breathing exercises, or journaling.', tip: 'Put your phone in another room while sleeping.' },
        { t: 'Integration Day', d: 'Combine all the best habits from this week. Lemon water morning, green-heavy meals, no sugar, a 30-min walk, and phone-free evening.', tip: 'Write down which habits you want to keep permanently.' },
      ],
    },
  },

  // ===== JANUARY 2027 =====
  {
    id: 'body-measurements', release: '2027-01-05', type: 'tracker',
    title: 'Body Measurements', desc: 'Track waist, hips, arms & thighs — the scale doesn\'t tell the full story.',
    icon: 'Ruler', iconColor: 'text-violet-500', bg: 'bg-violet-50', border: 'border-violet-100',
    content: {
      intro: 'The scale often lies. You can lose inches of fat while gaining lean muscle — and the number stays the same. Tracking your measurements weekly reveals your true transformation.',
      fields: [
        { id: 'waist', label: 'Waist', unit: 'in' },
        { id: 'hips', label: 'Hips', unit: 'in' },
        { id: 'chest', label: 'Chest', unit: 'in' },
        { id: 'arms', label: 'Right Arm', unit: 'in' },
        { id: 'thighs', label: 'Right Thigh', unit: 'in' },
      ],
      key: 'alkalean_body_measurements',
    },
  },
  {
    id: 'alkaline-food-guide', release: '2027-01-12', type: 'guide',
    title: 'Alkaline Food Guide', desc: 'Complete list of alkaline vs acidic foods — know exactly what to eat.',
    icon: 'Apple', iconColor: 'text-green-500', bg: 'bg-green-50', border: 'border-green-100',
    content: {
      intro: 'Understanding which foods are alkaline and which are acidic is the foundation of your AlkaLean journey. This guide breaks it down into simple categories so you always know what to reach for.',
      sections: [
        { t: 'Highly Alkaline Foods', items: ['Spinach, kale, and Swiss chard', 'Cucumber, celery, and watercress', 'Avocado and coconut', 'Lemons and limes (yes, they\'re alkaline!)', 'Wheatgrass and spirulina', 'Himalayan salt and sea vegetables'] },
        { t: 'Moderately Alkaline', items: ['Broccoli, cauliflower, and Brussels sprouts', 'Sweet potato and beets', 'Almonds, sesame seeds, and flaxseed', 'Olive oil and coconut oil', 'Herbal teas (especially green tea)', 'Garlic, ginger, and turmeric'] },
        { t: 'Mildly Alkaline', items: ['Most fruits (berries, apples, grapes, melon)', 'Quinoa and millet', 'Lentils and chickpeas', 'Fresh herbs (basil, parsley, cilantro)', 'Wild rice and oats', 'Most mushrooms'] },
        { t: 'Acidic Foods to Limit', items: ['Processed sugar and artificial sweeteners', 'White flour and refined grains', 'Red meat and pork', 'Dairy (milk, cheese, yogurt)', 'Coffee and alcohol', 'Fried foods and trans fats'] },
      ],
      tip: 'Aim for 80% alkaline and 20% acidic in every meal. You don\'t need to be perfect — consistency matters more than perfection.',
    },
  },
  {
    id: 'breathing-exercises', release: '2027-01-19', type: 'guide',
    title: 'Stress Relief Breathing', desc: '5 breathing techniques that reduce cortisol and support weight loss.',
    icon: 'Wind', iconColor: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-100',
    content: {
      intro: 'Stress triggers cortisol — the hormone that makes your body store belly fat. These 5 breathing techniques activate your parasympathetic nervous system, lowering stress and supporting your weight loss journey.',
      sections: [
        { t: '4-7-8 Breathing', items: ['Inhale through your nose for 4 seconds', 'Hold your breath for 7 seconds', 'Exhale slowly through your mouth for 8 seconds', 'Repeat 4 cycles. Best done before bed.'] },
        { t: 'Box Breathing', items: ['Inhale for 4 seconds', 'Hold for 4 seconds', 'Exhale for 4 seconds', 'Hold empty for 4 seconds', 'Repeat 5-8 cycles. Great for anxiety.'] },
        { t: 'Diaphragmatic Breathing', items: ['Place one hand on chest, one on belly', 'Breathe in slowly — only the belly hand should rise', 'Exhale slowly, letting belly fall naturally', 'Do 10 breaths. Improves digestion and reduces bloating.'] },
        { t: 'Alternate Nostril Breathing', items: ['Close right nostril with thumb, inhale left', 'Close left nostril with ring finger, exhale right', 'Inhale right, then switch and exhale left', 'Continue 5-10 cycles. Balances the nervous system.'] },
        { t: 'Physiological Sigh', items: ['Take a double inhale through the nose (sniff-sniff)', 'Then one long exhale through the mouth', 'This is the fastest way to calm down — works in one breath', 'Use it anytime you feel stressed or overwhelmed.'] },
      ],
      tip: 'Practice one technique daily for a week before switching. Even 2 minutes of focused breathing can lower cortisol by up to 25%.',
    },
  },
  {
    id: 'bmi-calculator', release: '2027-01-26', type: 'calculator',
    title: 'BMI Calculator', desc: 'Calculate your Body Mass Index and understand what your number means.',
    icon: 'Scale', iconColor: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100',
    content: {
      intro: 'BMI is a starting point — not the full picture. It doesn\'t account for muscle mass or body composition, but it gives you a baseline to track your progress alongside measurements and how you feel.',
      inputs: [
        { id: 'weight', label: 'Weight', unit: 'lbs', ph: '150' },
        { id: 'height_ft', label: 'Height (feet)', unit: 'ft', ph: '5' },
        { id: 'height_in', label: 'Height (inches)', unit: 'in', ph: '6' },
      ],
      formula: 'bmi',
      resultLabel: 'Your BMI',
      tips: [
        'Under 18.5: Underweight — focus on nutrient-dense foods',
        '18.5–24.9: Normal — maintain with AlkaLean protocol',
        '25–29.9: Overweight — your protocol is working, keep going',
        '30+: Obese — stay consistent, results compound over weeks',
      ],
    },
  },

  // ===== FEBRUARY 2027 =====
  {
    id: 'fasting-guide', release: '2027-02-02', type: 'guide',
    title: 'Intermittent Fasting Guide', desc: 'How to combine fasting with AlkaLean for faster results.',
    icon: 'Clock', iconColor: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100',
    content: {
      intro: 'Intermittent fasting accelerates fat burning by giving your body time to use stored energy. Combined with your AlkaLean shots, it creates a powerful alkaline-fasting synergy. Here\'s how to do it safely.',
      sections: [
        { t: '16:8 Method (Recommended)', items: ['Fast for 16 hours, eat within an 8-hour window', 'Example: eat between 11am–7pm, fast 7pm–11am', 'Take your AlkaLean shot at 10:30am (breaks the fast gently)', 'Start with 14:10 if 16 hours feels too long'] },
        { t: 'What You Can Have During Fasting', items: ['Water (plain, with lemon, or mineral)', 'Black coffee or green tea (no sugar, no milk)', 'Your AlkaLean shot (the apple cider vinegar version)', 'Himalayan salt in water if feeling lightheaded'] },
        { t: 'What to Avoid', items: ['Any calories during the fasting window', 'Artificial sweeteners (they spike insulin)', 'Chewing gum (triggers digestive enzymes)', 'Fruit juices or smoothies until eating window opens'] },
        { t: 'Tips for Success', items: ['Stay busy during the last 2 hours of your fast', 'Break your fast with protein + healthy fat, not carbs', 'Don\'t overeat in your window — eat normally', 'If you feel unwell, eat. Fasting should challenge, not harm.'] },
      ],
      tip: 'Most women see the best results with 16:8 combined with AlkaLean. Start with 3 days per week and work up to daily.',
    },
  },
  {
    id: 'inflammation-quiz', release: '2027-02-09', type: 'quiz',
    title: 'Inflammation Level Quiz', desc: 'Are you silently inflamed? Take this quiz to find out.',
    icon: 'AlertCircle', iconColor: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100',
    content: {
      intro: 'Chronic inflammation is the hidden driver behind weight gain, bloating, fatigue, and skin problems. Answer these 8 questions honestly to assess your inflammation level.',
      questions: [
        { q: 'How often do you feel bloated after meals?', a: ['Rarely', 'Sometimes', 'Most days', 'Almost every meal'], p: [1, 2, 3, 4] },
        { q: 'How would you describe your energy levels?', a: ['Consistently high', 'Good with afternoon dips', 'Often tired', 'Exhausted most of the time'], p: [1, 2, 3, 4] },
        { q: 'Do you experience joint pain or stiffness?', a: ['Never', 'Occasionally', 'Frequently', 'Daily'], p: [1, 2, 3, 4] },
        { q: 'How is your skin?', a: ['Clear and glowing', 'Mostly clear with occasional breakouts', 'Frequent acne or redness', 'Persistent skin issues (eczema, rashes)'], p: [1, 2, 3, 4] },
        { q: 'How often do you eat processed or fried foods?', a: ['Rarely (1-2x/month)', 'Sometimes (1-2x/week)', 'Often (3-5x/week)', 'Daily'], p: [1, 2, 3, 4] },
        { q: 'How well do you sleep?', a: ['Deep, restful sleep', 'Generally OK with some restlessness', 'Often wake up during the night', 'Chronic insomnia or poor sleep'], p: [1, 2, 3, 4] },
        { q: 'Do you experience brain fog or difficulty concentrating?', a: ['Never', 'Occasionally', 'Frequently', 'Most of the time'], p: [1, 2, 3, 4] },
        { q: 'How often do you have headaches?', a: ['Rarely', '1-2 times per month', 'Weekly', 'Multiple times per week'], p: [1, 2, 3, 4] },
      ],
      results: [
        { max: 12, t: 'Low Inflammation', d: 'Your body shows minimal signs of chronic inflammation. Keep up your alkaline lifestyle to maintain this!', tips: ['Continue your AlkaLean protocol', 'Maintain your current eating habits', 'Focus on prevention with anti-inflammatory foods'] },
        { max: 20, t: 'Moderate Inflammation', d: 'You show some inflammatory markers. Small changes in diet and lifestyle can make a big difference.', tips: ['Increase green vegetables to 50% of meals', 'Remove processed foods for 2 weeks', 'Add turmeric and ginger to your daily routine', 'Prioritize 7-8 hours of quality sleep'] },
        { max: 28, t: 'High Inflammation', d: 'Your body is sending clear signals of chronic inflammation. This is likely affecting your weight loss and energy.', tips: ['Follow the anti-inflammatory food guide strictly', 'Eliminate sugar and processed foods completely', 'Add omega-3 sources (flaxseed, walnuts, sardines)', 'Practice stress-relief breathing daily', 'Consider an elimination diet to find trigger foods'] },
        { max: 32, t: 'Severe Inflammation', d: 'Your inflammation levels are very high. This is almost certainly blocking your weight loss. Aggressive dietary changes are needed.', tips: ['Prioritize this above all other goals', 'Go 100% alkaline for 30 days', 'Remove all dairy, gluten, and sugar', 'Consult a healthcare provider if symptoms persist', 'Double your AlkaLean protocol focus'] },
      ],
    },
  },
  {
    id: 'self-care-checklist', release: '2027-02-16', type: 'guide',
    title: 'Self-Care Checklist', desc: 'Daily, weekly & monthly rituals for body and mind wellness.',
    icon: 'Heart', iconColor: 'text-pink-500', bg: 'bg-pink-50', border: 'border-pink-100',
    content: {
      intro: 'Weight loss isn\'t just about food and exercise. Your mental and emotional health directly impact cortisol, cravings, and motivation. Build these self-care habits into your routine.',
      sections: [
        { t: 'Daily Rituals (5-10 min)', items: ['Morning: 2 minutes of breathing exercises before checking your phone', 'Midday: Step outside for 5 minutes of sunlight and fresh air', 'Evening: Write 3 things you\'re grateful for today', 'Before bed: 5-minute gentle stretch or body scan meditation'] },
        { t: 'Weekly Practices (30-60 min)', items: ['Take a long bath with Epsom salts and lavender', 'Cook one new alkaline recipe from scratch', 'Digital detox: 2 hours without any screens', 'Move your body in a way that feels fun (dance, swim, hike)'] },
        { t: 'Monthly Check-ins', items: ['Take progress photos and measurements', 'Review your AlkaLean journal entries', 'Reassess your goals — are they still right for you?', 'Do something kind for yourself that has nothing to do with weight'] },
        { t: 'Red Flags to Watch', items: ['Skipping meals to "speed up" results (this backfires)', 'Negative self-talk about your body', 'Comparing yourself to others on social media', 'Exercising through pain or exhaustion'] },
      ],
      tip: 'Self-care isn\'t selfish — it\'s the foundation of sustainable weight loss. When you take care of yourself mentally, your body responds physically.',
    },
  },
  {
    id: 'energy-tracker', release: '2027-02-23', type: 'tracker',
    title: 'Energy Level Tracker', desc: 'Log your energy daily — spot patterns and optimize your routine.',
    icon: 'Zap', iconColor: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-100',
    content: {
      intro: 'Energy levels reveal what\'s working and what isn\'t. Track your energy daily to discover patterns — you might find that certain foods, sleep habits, or activities have a bigger impact than you thought.',
      fields: [
        { id: 'morning', label: 'Morning Energy', unit: '/10' },
        { id: 'afternoon', label: 'Afternoon Energy', unit: '/10' },
        { id: 'evening', label: 'Evening Energy', unit: '/10' },
      ],
      key: 'alkalean_energy_tracker',
      scaleMax: 10,
    },
  },

  // ===== MARCH 2027 =====
  {
    id: 'spring-detox', release: '2027-03-02', type: 'challenge',
    title: 'Spring Detox Challenge', desc: '14-day deep cleanse to reset your body for the new season.',
    icon: 'Flower2', iconColor: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100',
    content: {
      intro: 'Spring is nature\'s renewal — and yours too. This 14-day detox goes deeper than a quick cleanse, targeting your liver, gut, and lymphatic system. Pair it with your AlkaLean protocol for maximum results.',
      days: [
        { t: 'Lemon Water Day', d: 'Start every meal with warm lemon water. 3L total water today. No caffeine.', tip: 'Add a pinch of cayenne to boost circulation.' },
        { t: 'Raw Food Day', d: 'All meals are raw today — salads, smoothies, raw veggies, nuts, and fruits.', tip: 'Prep everything the night before for easy meals.' },
        { t: 'Liver Support', d: 'Eat beets, dandelion greens, and artichoke today. These are your liver\'s best friends.', tip: 'Beet juice is powerful — start with a small glass.' },
        { t: 'Lymph Activation', d: 'Dry brush your skin before showering. Walk for 30 minutes. Drink ginger tea.', tip: 'Brush toward your heart in long, sweeping strokes.' },
        { t: 'Elimination Focus', d: 'High fiber day: chia seeds, flaxseed, leafy greens, and plenty of water.', tip: '2 tbsp of chia seeds in water 30 min before meals.' },
        { t: 'Anti-Inflammatory', d: 'Every meal includes turmeric, ginger, or garlic. Make golden milk for the evening.', tip: 'Always pair turmeric with black pepper for absorption.' },
        { t: 'Rest & Repair', d: 'Gentle day. Restorative yoga or stretching. Early bedtime. Bone broth or vegetable broth.', tip: 'Your body detoxes most while sleeping — aim for 9 hours.' },
        { t: 'Green Juice Day', d: 'Replace one meal with green juice: cucumber, celery, spinach, lemon, ginger.', tip: 'Drink juice on an empty stomach for best absorption.' },
        { t: 'Sweat Session', d: 'Exercise to sweat today — brisk walking, dancing, or any activity that gets you perspiring.', tip: 'Sweating is one of your body\'s main detox pathways.' },
        { t: 'Mindful Eating', d: 'No phone, TV, or distractions during meals. Chew each bite 20+ times. Notice flavors.', tip: 'Put your fork down between bites.' },
        { t: 'Probiotic Boost', d: 'Include fermented foods at every meal: sauerkraut, kimchi, kombucha, or kefir.', tip: 'Start with small portions if you\'re new to fermented foods.' },
        { t: 'Skin Detox', d: 'Dry brush, Epsom salt bath, and natural skincare only. Your skin is your largest organ.', tip: 'Add 2 cups of Epsom salt and 10 drops of lavender oil.' },
        { t: 'Digital Fast', d: 'Minimal screen time today. Spend time in nature, cook from scratch, read a book.', tip: 'Digital stimulation raises cortisol — give your brain a break.' },
        { t: 'Integration', d: 'Combine your favorite elements from the past 2 weeks into one ideal day. This is your template.', tip: 'Write down your personal detox protocol to repeat seasonally.' },
      ],
    },
  },
  {
    id: 'smoothie-recipes', release: '2027-03-09', type: 'guide',
    title: 'Alkaline Smoothie Recipes', desc: '12 delicious smoothies that support weight loss and energy.',
    icon: 'Utensils', iconColor: 'text-lime-500', bg: 'bg-lime-50', border: 'border-lime-100',
    content: {
      intro: 'Smoothies are the fastest way to pack alkaline nutrition into your day. Each recipe is designed to support fat burning, reduce inflammation, and keep you full for hours.',
      sections: [
        { t: 'Morning Energy Smoothies', items: ['Green Goddess: spinach, banana, almond milk, chia seeds, honey', 'Tropical Alkaline: mango, pineapple, coconut water, lime, turmeric', 'Berry Blast: mixed berries, oat milk, flaxseed, vanilla extract'] },
        { t: 'Post-Workout Recovery', items: ['Protein Power: banana, almond butter, oat milk, cacao, hemp seeds', 'Green Recovery: kale, cucumber, apple, ginger, lemon, protein powder', 'Beet Boost: beet, carrot, orange, ginger — rebuilds muscle'] },
        { t: 'Fat-Burning Smoothies', items: ['Metabolism Fire: green tea, spinach, grapefruit, cayenne, ginger', 'ACV Cleanse: apple cider vinegar, apple, cinnamon, almond milk', 'Lemon Detox: lemon, cucumber, mint, coconut water, chia seeds'] },
        { t: 'Evening Wind-Down', items: ['Golden Milk Smoothie: turmeric, banana, oat milk, cinnamon, black pepper', 'Cherry Sleep: tart cherries, almond milk, honey, vanilla — promotes melatonin', 'Avocado Dream: avocado, cacao, almond milk, dates — healthy fats for repair'] },
      ],
      tip: 'Prep smoothie bags on Sunday: measure ingredients into freezer bags, then just dump and blend each morning. Takes 2 minutes.',
    },
  },
  {
    id: 'alkaline-quiz', release: '2027-03-16', type: 'quiz',
    title: 'Alkaline Knowledge Quiz', desc: 'Test your knowledge — how much do you really know about alkaline living?',
    icon: 'Brain', iconColor: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-100',
    content: {
      intro: 'Think you know your alkaline facts? This quiz tests your understanding of pH balance, alkaline foods, and the science behind your AlkaLean protocol.',
      questions: [
        { q: 'Which of these foods is actually alkaline despite tasting acidic?', a: ['Orange juice', 'Lemon', 'Tomato sauce', 'Vinegar'], p: [0, 3, 1, 2] },
        { q: 'What is the ideal blood pH range?', a: ['6.0–6.5', '7.0–7.2', '7.35–7.45', '8.0–8.5'], p: [0, 1, 3, 0] },
        { q: 'Which mineral is most important for alkalizing the body?', a: ['Iron', 'Calcium', 'Magnesium', 'Sodium'], p: [0, 1, 3, 0] },
        { q: 'Which of these is the most acidic?', a: ['Green tea', 'Black coffee', 'Soda', 'Sparkling water'], p: [0, 1, 3, 1] },
        { q: 'What happens when your body is too acidic?', a: ['You lose weight faster', 'Your body stores fat to protect organs', 'Your metabolism speeds up', 'Nothing noticeable'], p: [0, 3, 0, 0] },
        { q: 'Which cooking method preserves the most alkaline minerals?', a: ['Deep frying', 'Boiling', 'Steaming', 'Microwaving'], p: [0, 1, 3, 1] },
        { q: 'How much of your plate should be alkaline foods?', a: ['30%', '50%', '60%', '80%'], p: [0, 1, 2, 3] },
        { q: 'Which of these is an alkaline protein source?', a: ['Chicken breast', 'Almonds', 'Whey protein', 'Eggs'], p: [0, 3, 0, 1] },
      ],
      results: [
        { max: 8, t: 'Alkaline Beginner', d: 'You\'re just getting started! No worries — that\'s exactly why you have AlkaLean. Keep following your protocol and explore the food guide.', tips: ['Read the Alkaline Food Guide in Tools', 'Focus on adding greens to every meal'] },
        { max: 16, t: 'Alkaline Enthusiast', d: 'You have a solid base of knowledge. A few gaps here and there, but you\'re on the right track.', tips: ['Experiment with new alkaline recipes', 'Pay attention to how different foods make you feel'] },
        { max: 24, t: 'Alkaline Expert', d: 'Impressive! You really understand the alkaline lifestyle. You\'re getting the most out of your AlkaLean journey.', tips: ['Share your knowledge with friends and family', 'Try the advanced smoothie and meal prep strategies'] },
      ],
    },
  },
  {
    id: 'walking-challenge', release: '2027-03-23', type: 'challenge',
    title: '30-Day Walking Challenge', desc: 'Start at 15 minutes and build to 60 — the simplest exercise that works.',
    icon: 'Footprints', iconColor: 'text-teal-500', bg: 'bg-teal-50', border: 'border-teal-100',
    content: {
      intro: 'Walking is the most underrated fat burner. It doesn\'t spike cortisol like intense exercise, it\'s free, and anyone can do it. This progressive 30-day challenge builds your habit from scratch.',
      days: [
        { t: '15-min walk', d: 'Easy pace around your neighborhood. Just get moving.', tip: 'Morning walks boost metabolism for the whole day.' },
        { t: '15-min walk', d: 'Same duration, try a different route.', tip: 'Listen to a podcast to make it enjoyable.' },
        { t: '20-min walk', d: 'Increase by 5 minutes today.', tip: 'Focus on posture — shoulders back, core engaged.' },
        { t: '20-min walk', d: 'Walk after your largest meal today.', tip: 'Post-meal walks reduce blood sugar spikes by 30%.' },
        { t: '25-min walk', d: 'Another 5-minute increase. You\'re building!', tip: 'Swing your arms naturally for better calorie burn.' },
        { t: 'Rest day', d: 'Gentle stretching only. Your body adapts during rest.', tip: 'Do 10 minutes of yoga or simple stretches.' },
        { t: '25-min walk', d: 'Pick up the pace slightly — brisk but conversational.', tip: 'If you can\'t talk comfortably, slow down a bit.' },
        { t: '30-min walk', d: 'You\'ve hit the 30-minute mark! This is where fat burning kicks in.', tip: 'Fat oxidation increases significantly after 20 minutes.' },
        { t: '30-min walk', d: 'Same duration, add a hill or incline if possible.', tip: 'Inclines work glutes and hamstrings more intensely.' },
        { t: '30-min walk', d: 'Walk at sunrise or sunset today for vitamin D and mood boost.', tip: 'Sunlight exposure helps regulate sleep hormones.' },
        { t: '35-min walk', d: 'Increasing again. You\'re ahead of most people!', tip: 'Invite a friend — accountability partners help.' },
        { t: '35-min walk', d: 'Try interval walking: 2 min fast, 2 min normal, repeat.', tip: 'Intervals increase calorie burn by 20% compared to steady pace.' },
        { t: 'Rest day', d: 'Active rest: gentle stretching and foam rolling.', tip: 'Roll out your calves and quads if they\'re sore.' },
        { t: '35-min walk', d: 'Find a park or nature trail for today\'s walk.', tip: 'Walking in nature reduces cortisol more than urban walking.' },
        { t: '40-min walk', d: 'New milestone! 40 minutes of steady fat burning.', tip: 'Stay hydrated — bring a water bottle on longer walks.' },
        { t: '40-min walk', d: 'Walk before breakfast today for maximum fat oxidation.', tip: 'Fasted walking burns more stored fat as fuel.' },
        { t: '40-min walk', d: 'Add light arm exercises: pump arms, circle wrists.', tip: 'Engaging upper body increases total calorie burn.' },
        { t: '45-min walk', d: 'You\'re in serious walker territory now!', tip: 'Good walking shoes make a huge difference.' },
        { t: '45-min walk', d: 'Walk somewhere you haven\'t been before — explore.', tip: 'Novelty keeps your brain engaged and time flies.' },
        { t: 'Rest day', d: 'Full rest. You\'ve earned it!', tip: 'Massage your feet — they\'re doing all the work.' },
        { t: '45-min walk', d: 'Evening walk tonight — great for digestion and sleep.', tip: 'Avoid walking too close to bedtime (2+ hours before).' },
        { t: '50-min walk', d: 'Almost at the hour mark! Incredible progress.', tip: 'Break it into two 25-min walks if needed.' },
        { t: '50-min walk', d: 'Walk and listen to an audiobook or educational content.', tip: 'Walking + learning = double ROI on your time.' },
        { t: '50-min walk', d: 'Interval day: 3 min brisk, 2 min easy, repeat for 50 min.', tip: 'You\'ll burn 30% more calories with intervals.' },
        { t: '55-min walk', d: 'You\'re so close to the full hour!', tip: 'Think about how different you feel vs day 1.' },
        { t: '55-min walk', d: 'Walk somewhere scenic. Reward yourself with the view.', tip: 'Take a photo — this is part of your transformation.' },
        { t: 'Rest day', d: 'Celebrate how far you\'ve come. Stretch and relax.', tip: 'Write in your journal about how walking has changed things.' },
        { t: '60-min walk', d: 'ONE HOUR! You did it! This is a massive achievement.', tip: 'At this level, you\'re burning 300-400 calories per walk.' },
        { t: '60-min walk', d: 'Make this your favorite route — your victory lap.', tip: 'You\'ve built a habit that most people never achieve.' },
        { t: '60-min walk', d: 'Final day! Walk with pride. You\'re a different person than 30 days ago.', tip: 'Keep this habit going — it\'s yours now forever.' },
      ],
    },
  },
  {
    id: 'mindful-eating', release: '2027-03-30', type: 'guide',
    title: 'Mindful Eating Guide', desc: 'Eat less, enjoy more, and lose weight — without counting calories.',
    icon: 'Brain', iconColor: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100',
    content: {
      intro: 'Most overeating happens on autopilot — eating while distracted, rushing through meals, or eating from emotions instead of hunger. Mindful eating fixes this at the root.',
      sections: [
        { t: 'The 5 Principles', items: ['Eat only when physically hungry (not bored, stressed, or emotional)', 'Sit down at a table for every meal — no standing, no car, no desk', 'Put your fork down between every bite', 'Chew each bite 20-30 times before swallowing', 'Stop eating when you\'re 80% full — not stuffed'] },
        { t: 'The Hunger Scale', items: ['1-2: Starving (you\'ve waited too long — eat now)', '3-4: Hungry (ideal time to start eating)', '5-6: Satisfied (stop here — this is the sweet spot)', '7-8: Full (you\'ve eaten too much)', '9-10: Stuffed (uncomfortable — this is overeating)'] },
        { t: 'Breaking Bad Habits', items: ['Phone away during meals — it makes you eat 25% more', 'Use smaller plates — visual cues trick your brain', 'Serve meals from the stove, not the table (less second helpings)', 'Wait 20 minutes before deciding on seconds (fullness takes time)'] },
        { t: 'Emotional Eating Solutions', items: ['Before eating, ask: "Am I hungry or feeling something?"', 'If emotional: take 5 deep breaths, drink water, wait 10 minutes', 'Keep a trigger journal — note what emotions precede overeating', 'Replace food comfort with: walking, calling a friend, journaling'] },
      ],
      tip: 'Start with just ONE meal per day fully mindful. Within a week, you\'ll naturally eat 15-20% less without trying.',
    },
  },

  // ===== APRIL 2027 =====
  {
    id: 'gut-health-quiz', release: '2027-04-06', type: 'quiz',
    title: 'Gut Health Quiz', desc: 'Is your gut helping or hurting your weight loss? Find out now.',
    icon: 'Stethoscope', iconColor: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100',
    content: {
      intro: 'Your gut controls 70% of your immune system and produces most of your serotonin. An unhealthy gut can completely stall weight loss no matter how well you eat.',
      questions: [
        { q: 'How often do you experience bloating?', a: ['Rarely', 'After certain foods', 'Most days', 'Constantly'], p: [1, 2, 3, 4] },
        { q: 'How regular are your bowel movements?', a: ['Daily, well-formed', 'Most days', 'Irregular (every 2-3 days)', 'Chronic constipation or diarrhea'], p: [1, 2, 3, 4] },
        { q: 'Do you have food sensitivities?', a: ['None that I know of', '1-2 foods', 'Several foods', 'Many foods cause issues'], p: [1, 2, 3, 4] },
        { q: 'How often have you taken antibiotics in the past 2 years?', a: ['Never', 'Once', '2-3 times', '4+ times'], p: [1, 2, 3, 4] },
        { q: 'Do you eat fermented foods regularly?', a: ['Daily', 'A few times per week', 'Rarely', 'Never'], p: [1, 2, 3, 4] },
        { q: 'How would you describe your sugar cravings?', a: ['Minimal', 'Occasional', 'Strong and frequent', 'Overpowering'], p: [1, 2, 3, 4] },
        { q: 'Do you experience acid reflux or heartburn?', a: ['Never', 'Rarely', 'Weekly', 'Daily'], p: [1, 2, 3, 4] },
        { q: 'How is your mood typically?', a: ['Stable and positive', 'Mostly good with some lows', 'Frequently anxious or irritable', 'Persistent low mood'], p: [1, 2, 3, 4] },
      ],
      results: [
        { max: 12, t: 'Healthy Gut', d: 'Your gut appears to be in good shape! Keep maintaining it with fermented foods and fiber.', tips: ['Continue eating probiotic-rich foods', 'Maintain your alkaline diet'] },
        { max: 20, t: 'Needs Attention', d: 'Your gut could use some TLC. Small changes can make a big difference.', tips: ['Add fermented foods daily', 'Increase fiber from vegetables', 'Reduce sugar and processed foods', 'Consider the 7X Accelerator gut protocol'] },
        { max: 28, t: 'Compromised Gut', d: 'Your gut health is significantly impacted and likely slowing your weight loss.', tips: ['Follow the 7X Accelerator protocol strictly', 'Eliminate gluten and dairy for 30 days', 'Take a quality probiotic supplement', 'Bone broth daily for gut lining repair'] },
        { max: 32, t: 'Critical — Gut Reset Needed', d: 'Your gut needs serious repair. This is likely the #1 factor blocking your results.', tips: ['Priority one: complete gut reset', 'Eliminate all processed foods', 'Follow the Spring Detox Challenge', 'Consider consulting a functional medicine doctor'] },
      ],
    },
  },
  {
    id: 'morning-routine', release: '2027-04-13', type: 'guide',
    title: 'Morning Routine Guide', desc: 'Build a morning that sets you up for weight loss all day.',
    icon: 'Sun', iconColor: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100',
    content: {
      intro: 'The first 60 minutes of your day determine your cortisol levels, cravings, and energy for the next 16 hours. A strategic morning routine is one of the most powerful weight loss tools you have.',
      sections: [
        { t: 'Minute 0-5: Wake Up Right', items: ['No snooze button — it fragments your sleep cycles', 'Feet on the floor, 3 deep breaths', 'Open curtains immediately — light suppresses melatonin', 'Splash cold water on your face to activate your nervous system'] },
        { t: 'Minute 5-15: Hydrate & Alkalize', items: ['Drink 16oz of room-temperature lemon water', 'Take your AlkaLean shot', 'Add a pinch of Himalayan salt for minerals', 'No coffee yet — wait at least 90 minutes after waking'] },
        { t: 'Minute 15-30: Move Your Body', items: ['5-10 minutes of stretching or yoga', 'Or a 15-minute walk outside (sunlight + movement)', 'Nothing intense — gentle activation only', 'This resets your circadian rhythm and cortisol curve'] },
        { t: 'Minute 30-60: Fuel & Focus', items: ['Eat a protein-rich breakfast (or start your fasting window)', 'No phone or social media during meals', 'Set your top 3 priorities for the day', 'Take 2 minutes to visualize your ideal body and health'] },
      ],
      tip: 'You don\'t need to do all of this on day one. Start with lemon water + AlkaLean shot, and add one element per week.',
    },
  },
  {
    id: 'anti-inflammatory-foods', release: '2027-04-20', type: 'guide',
    title: 'Anti-Inflammatory Foods', desc: 'The top 30 foods that fight inflammation and melt fat.',
    icon: 'Leaf', iconColor: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100',
    content: {
      intro: 'Chronic inflammation is the hidden driver of weight gain, bloating, and fatigue. These 30 foods actively fight inflammation while supporting your AlkaLean protocol.',
      sections: [
        { t: 'Powerhouse Anti-Inflammatory Foods', items: ['Turmeric — the king of anti-inflammatory spices (always with black pepper)', 'Wild salmon — rich in omega-3 fatty acids', 'Blueberries — packed with antioxidants', 'Extra virgin olive oil — reduces inflammatory markers', 'Leafy greens (spinach, kale) — rich in magnesium', 'Walnuts — plant-based omega-3 source'] },
        { t: 'Fruits & Vegetables', items: ['Avocado — healthy fats that reduce CRP levels', 'Broccoli — sulforaphane compound fights inflammation', 'Bell peppers — high vitamin C and quercetin', 'Tomatoes — lycopene reduces lung and systemic inflammation', 'Cherries — reduce uric acid and joint pain', 'Pineapple — bromelain enzyme fights swelling'] },
        { t: 'Spices, Herbs & Teas', items: ['Ginger — as effective as ibuprofen for pain', 'Cinnamon — lowers blood sugar and inflammation', 'Green tea — EGCG compound is powerfully anti-inflammatory', 'Rosemary — rosmarinic acid reduces histamine', 'Cloves — highest antioxidant content of all spices', 'Cayenne — capsaicin reduces substance P (pain molecule)'] },
        { t: 'Proteins & Healthy Fats', items: ['Sardines — small fish, massive anti-inflammatory punch', 'Flaxseed — ground for best absorption', 'Hemp seeds — perfect omega 3:6 ratio', 'Coconut oil — lauric acid fights inflammation', 'Bone broth — heals gut lining, reduces joint inflammation', 'Eggs (pasture-raised) — choline supports liver detox'] },
      ],
      tip: 'Try to include at least 5 of these foods every single day. The cumulative effect over weeks is dramatic.',
    },
  },
  {
    id: 'macro-calculator', release: '2027-04-27', type: 'calculator',
    title: 'Macro Calculator', desc: 'Find your ideal protein, carb & fat split for weight loss.',
    icon: 'Calculator', iconColor: 'text-violet-500', bg: 'bg-violet-50', border: 'border-violet-100',
    content: {
      intro: 'While you don\'t need to obsess over macros on AlkaLean, knowing your ideal protein/carb/fat ratio helps you make smarter food choices. This calculator gives you a personalized target.',
      inputs: [
        { id: 'weight', label: 'Weight', unit: 'lbs', ph: '150' },
        { id: 'goal', label: 'Goal', unit: '', ph: '', select: ['Lose weight', 'Maintain weight', 'Build muscle'] },
        { id: 'activity', label: 'Activity level', unit: '', ph: '', select: ['Sedentary', 'Light exercise', 'Moderate', 'Very active'] },
      ],
      formula: 'macros',
      resultLabel: 'Your daily macros',
      tips: [
        'Protein keeps you full and preserves muscle while losing fat',
        'Healthy fats are essential for hormone balance',
        'Focus on complex carbs from vegetables and whole grains',
        'Don\'t stress exact numbers — use this as a general guide',
      ],
    },
  },

  // ===== MAY 2027 =====
  {
    id: 'sugar-detox', release: '2027-05-04', type: 'challenge',
    title: '7-Day Sugar Detox', desc: 'Break your sugar addiction in one week. It\'s hard but worth it.',
    icon: 'Ban', iconColor: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100',
    content: {
      intro: 'Sugar is as addictive as some drugs — and it\'s in everything. This 7-day challenge breaks the cycle. Days 2-4 are the hardest. After that, cravings plummet and energy soars.',
      days: [
        { t: 'Preparation', d: 'Remove all sugary foods from your kitchen. Read labels — sugar hides as: sucrose, HFCS, dextrose, maltose, agave.', tip: 'Buy almonds, dark chocolate (85%+), and berries as replacements.' },
        { t: 'The Break', d: 'Zero added sugar. Expect headaches and irritability — this is withdrawal and it\'s temporary.', tip: 'Drink extra water and eat protein every 3 hours to stabilize blood sugar.' },
        { t: 'The Wall', d: 'Today is usually the hardest. Cravings peak. Push through — your brain is resetting.', tip: 'When cravings hit: 1 tbsp almond butter, sparkling water with lemon, or a walk.' },
        { t: 'The Turn', d: 'Most people notice cravings starting to fade by today. Energy begins to return.', tip: 'Eat a big salad with protein for lunch — satiety reduces cravings.' },
        { t: 'Clarity', d: 'Brain fog lifts. Food starts tasting different — sweeter and more flavorful naturally.', tip: 'Try biting into an apple — it will taste incredibly sweet now.' },
        { t: 'Energy Surge', d: 'Most people report their best energy in months by day 6. No afternoon crash.', tip: 'Write down how you feel — you\'ll want to remember this when tempted later.' },
        { t: 'New Normal', d: 'You\'ve reset your palate and broken the cycle. Processed sugar will now taste overwhelmingly sweet.', tip: 'Going forward: allow treats occasionally, but sugar is never "daily" again.' },
      ],
    },
  },
  {
    id: 'herb-spice-guide', release: '2027-05-11', type: 'guide',
    title: 'Herb & Spice Health Guide', desc: 'Every spice in your kitchen is medicine — learn how to use them.',
    icon: 'Leaf', iconColor: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100',
    content: {
      intro: 'Before modern medicine, spices WERE medicine. Many of these have been validated by science. Here\'s how to turn your spice rack into a pharmacy.',
      sections: [
        { t: 'For Weight Loss', items: ['Cayenne pepper — boosts metabolism by 20% for hours after eating', 'Cinnamon — regulates blood sugar and reduces insulin spikes', 'Ginger — thermogenic effect burns more calories', 'Black pepper — piperine blocks new fat cell formation', 'Cumin — shown to reduce body fat by 15% in studies'] },
        { t: 'For Digestion', items: ['Fennel — relieves bloating and gas within minutes', 'Peppermint — relaxes gut muscles, eases IBS symptoms', 'Turmeric — anti-inflammatory, heals gut lining', 'Cardamom — stimulates digestive enzymes', 'Ginger — prevents nausea and speeds gastric emptying'] },
        { t: 'For Immunity', items: ['Garlic — natural antibiotic and antiviral', 'Oregano — highest antioxidant of any herb', 'Thyme — antibacterial, great for respiratory health', 'Rosemary — boosts brain function and fights infections', 'Star anise — shikimic acid (key compound in Tamiflu)'] },
        { t: 'For Stress & Sleep', items: ['Ashwagandha — lowers cortisol by up to 30%', 'Lavender — calming, reduces anxiety naturally', 'Chamomile — promotes sleep and reduces inflammation', 'Holy basil (tulsi) — adaptogen that balances stress hormones', 'Nutmeg — trace amounts in warm milk promote deep sleep'] },
      ],
      tip: 'Add at least 3 different spices to every meal. The variety compounds the health benefits.',
    },
  },
  {
    id: 'mood-tracker', release: '2027-05-18', type: 'tracker',
    title: 'Mood Tracker', desc: 'Track your emotional patterns — discover what lifts you up.',
    icon: 'Smile', iconColor: 'text-pink-500', bg: 'bg-pink-50', border: 'border-pink-100',
    content: {
      intro: 'Your mood and your weight are deeply connected. Stress, sadness, and anxiety trigger cortisol and emotional eating. Tracking your mood reveals patterns you can actually fix.',
      fields: [
        { id: 'mood', label: 'Overall Mood', unit: '/10' },
        { id: 'stress', label: 'Stress Level', unit: '/10' },
        { id: 'cravings', label: 'Cravings Intensity', unit: '/10' },
      ],
      key: 'alkalean_mood_tracker',
      scaleMax: 10,
    },
  },
  {
    id: 'alkaline-snacks', release: '2027-05-25', type: 'guide',
    title: 'Alkaline Snack Ideas', desc: '20 quick snacks that keep you on track between meals.',
    icon: 'Cookie', iconColor: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100',
    content: {
      intro: 'Snacking doesn\'t have to mean sabotaging your progress. These 20 alkaline-friendly snacks are quick, satisfying, and support your weight loss goals.',
      sections: [
        { t: 'No-Prep Snacks (Grab & Go)', items: ['Handful of raw almonds (about 20)', 'Apple slices with almond butter', 'Cucumber slices with hummus', 'A small avocado with sea salt and lime', 'Celery sticks with cashew butter'] },
        { t: 'Quick-Prep Snacks (5 min)', items: ['Chia seed pudding (prep night before)', 'Frozen grapes (nature\'s candy)', 'Trail mix: pumpkin seeds, coconut flakes, cacao nibs, goji berries', 'Rice cakes with avocado and everything bagel seasoning', 'Frozen banana "nice cream" blended with cacao'] },
        { t: 'Savory Snacks', items: ['Roasted chickpeas with cumin and paprika', 'Nori sheets with avocado and sesame seeds', 'Cherry tomatoes with fresh mozzarella and basil', 'Olives and almonds', 'Steamed edamame with sea salt'] },
        { t: 'Sweet Without Sugar', items: ['Dates stuffed with almond butter and sea salt', 'Dark chocolate (85%+) with berries', 'Coconut yogurt with cinnamon and hemp seeds', 'Baked apple slices with cinnamon', 'Frozen mango chunks with chili-lime seasoning'] },
      ],
      tip: 'Prep 3-4 snack options on Sunday so you never reach for junk food out of convenience.',
    },
  },

  // ===== JUNE 2027 =====
  {
    id: 'tdee-calculator', release: '2027-06-01', type: 'calculator',
    title: 'TDEE Calculator', desc: 'How many calories do you actually burn per day? The answer matters.',
    icon: 'Flame', iconColor: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100',
    content: {
      intro: 'TDEE (Total Daily Energy Expenditure) is the number of calories your body burns in a day including all activity. Knowing this number helps you understand why your body responds the way it does.',
      inputs: [
        { id: 'weight', label: 'Weight', unit: 'lbs', ph: '150' },
        { id: 'height_ft', label: 'Height (feet)', unit: 'ft', ph: '5' },
        { id: 'height_in', label: 'Height (inches)', unit: 'in', ph: '6' },
        { id: 'age', label: 'Age', unit: 'years', ph: '35' },
        { id: 'activity', label: 'Activity level', unit: '', ph: '', select: ['Sedentary', 'Light exercise', 'Moderate', 'Very active', 'Extremely active'] },
      ],
      formula: 'tdee',
      resultLabel: 'Your TDEE',
      tips: [
        'Eat 300-500 below TDEE for sustainable weight loss',
        'Never go below 1200 calories — it tanks your metabolism',
        'Recalculate every 10 lbs lost as your TDEE changes',
        'AlkaLean protocol optimizes what happens with those calories',
      ],
    },
  },
  {
    id: 'summer-challenge', release: '2027-06-08', type: 'challenge',
    title: 'Summer Tone-Up', desc: '21-day challenge combining diet, movement & mindset for summer.',
    icon: 'Sun', iconColor: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-100',
    content: {
      intro: 'Three weeks to feel confident this summer. This challenge combines clean eating, progressive movement, and daily mindset work. It\'s intense but transformative.',
      days: [
        { t: 'Set Intentions', d: 'Write your 3-week goal. Take "before" photos (front, side, back). Remove all junk food from home.', tip: 'Be specific: "I want to feel confident in my swimsuit" beats "lose weight."' },
        { t: 'Clean Eating', d: 'Only whole foods today. Nothing from a package, box, or drive-through.', tip: 'If your grandmother wouldn\'t recognize it as food, skip it.' },
        { t: 'Move 30 min', d: 'Walk, dance, swim, bike — anything that gets you moving for 30 continuous minutes.', tip: 'Morning exercise sets your metabolism for the entire day.' },
        { t: 'Hydration Focus', d: '3L of water minimum. Add lemon, cucumber, or mint for variety.', tip: 'Carry a marked water bottle to track intake visually.' },
        { t: 'No Sugar Day', d: 'Zero added sugar. Read every label. Focus on protein and healthy fats.', tip: 'Sugar cravings peak at 3pm — have almonds ready.' },
        { t: 'Core & Stretch', d: '15-min core workout + 15-min full body stretch.', tip: 'Planks, crunches, leg raises — all bodyweight.' },
        { t: 'Meal Prep Sunday', d: 'Prep your meals for the week. Cut veggies, cook grains, portion proteins.', tip: 'Prep 5 lunches and 5 snack bags — takes about 90 minutes.' },
        { t: 'Walk 45 min', d: 'Longer walk today. Bring water and enjoy the outdoors.', tip: 'Walk with purpose — maintain a brisk, steady pace.' },
        { t: 'Alkaline Focus', d: 'Every meal is 80% alkaline today. Greens, roots, seeds, fruits.', tip: 'Start each meal with a handful of raw greens.' },
        { t: 'HIIT Day', d: '20 min of interval training: 30 sec intense, 30 sec rest, repeat.', tip: 'Jumping jacks, burpees, mountain climbers, squat jumps.' },
        { t: 'Mindset Work', d: 'Write 10 things you love about your body RIGHT NOW. Gratitude + acceptance = motivation.', tip: 'Read this list every morning for the rest of the challenge.' },
        { t: 'Recovery', d: 'Gentle yoga, foam rolling, Epsom salt bath. Active recovery only.', tip: 'Recovery is when your body actually transforms.' },
        { t: 'Protein Power', d: 'Protein at every meal today. Aim for palm-size portion at each sitting.', tip: 'Protein preserves muscle while you lose fat — essential.' },
        { t: 'Walk 60 min', d: 'Your longest walk yet. Split into two 30-min walks if needed.', tip: 'Evening walk after dinner aids digestion and sleep.' },
        { t: 'Gut Reset', d: 'Fermented foods at every meal: ACV, sauerkraut, kimchi, kombucha.', tip: 'Your gut determines how well you absorb nutrients.' },
        { t: 'Dance Party', d: 'Put on your favorite music and dance for 30 minutes. Seriously!', tip: 'Dancing burns 200-400 calories/hour and releases endorphins.' },
        { t: 'Fasting Day', d: '16-hour fast today. Last meal at 7pm, next meal at 11am tomorrow.', tip: 'Water, black coffee, and green tea are fine during the fast.' },
        { t: 'Full Body Workout', d: '30 min of bodyweight exercises: squats, lunges, push-ups, planks.', tip: 'No gym needed — your body IS the equipment.' },
        { t: 'Smoothie Day', d: 'Replace one meal with an alkaline smoothie from the recipe collection.', tip: 'Green smoothies pack 3-4 servings of veggies in one glass.' },
        { t: 'Digital Detox', d: 'Minimal phone. No social media. Connect with nature and people instead.', tip: 'Comparison on social media increases cortisol — your enemy.' },
        { t: 'The Final Push', d: 'Take your "after" photos. Same poses as day 1. Compare and celebrate!', tip: 'You did 21 days! That\'s a habit now. Keep the best elements.' },
      ],
    },
  },
  {
    id: 'hydration-challenge', release: '2027-06-15', type: 'challenge',
    title: '7-Day Hydration Challenge', desc: 'Transform your body by mastering the simplest health habit.',
    icon: 'Droplets', iconColor: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100',
    content: {
      intro: 'Even mild dehydration slows your metabolism by 3%, increases hunger signals, and causes fatigue. This 7-day challenge builds a bulletproof hydration habit.',
      days: [
        { t: 'Baseline', d: 'Drink 8 glasses (64 oz) of water today. Mark each one off as you go.', tip: 'Start with a full glass before anything else in the morning.' },
        { t: 'Infused Water', d: '8 glasses again, but try 3 different infusions: lemon, cucumber-mint, berry.', tip: 'Prep infused water the night before in the fridge.' },
        { t: 'Timing It', d: 'Drink a glass at these times: wake up, 10am, noon, 2pm, 4pm, 6pm, 8pm, pre-bed.', tip: 'Set phone alarms until it becomes automatic.' },
        { t: 'Increase', d: 'Aim for 10 glasses today. Add one before each meal and one after each workout.', tip: 'Water before meals reduces calorie intake by 15%.' },
        { t: 'Electrolytes', d: 'Add a pinch of Himalayan salt to 2 of your glasses. Add lemon to 2 others.', tip: 'Plain water flushes electrolytes — minerals help you retain what you need.' },
        { t: 'Replace Drinks', d: 'Replace every other beverage (coffee, soda, juice) with water today.', tip: 'If you need flavor, use herbal tea — it counts!' },
        { t: 'Your New Normal', d: '10 glasses today. You should notice clearer skin, better energy, and less bloating.', tip: 'You\'ve built a hydration habit — keep going every day.' },
      ],
    },
  },
  {
    id: 'alkaline-drinks', release: '2027-06-22', type: 'guide',
    title: 'Alkaline Drinks & Juices', desc: '15 drinks that alkalize, energize, and support fat loss.',
    icon: 'Wine', iconColor: 'text-lime-500', bg: 'bg-lime-50', border: 'border-lime-100',
    content: {
      intro: 'What you drink matters as much as what you eat. These 15 alkaline drinks replace acidic beverages and actively support your weight loss.',
      sections: [
        { t: 'Morning Elixirs', items: ['Warm lemon water with Himalayan salt — your #1 daily drink', 'ACV tonic: 1 tbsp apple cider vinegar, warm water, cinnamon, raw honey', 'Green tea with fresh ginger and a squeeze of lemon', 'Golden milk: turmeric, black pepper, coconut milk, cinnamon, honey'] },
        { t: 'Afternoon Energy Drinks', items: ['Cucumber-mint water — naturally cooling and alkalizing', 'Matcha latte with oat milk — sustained energy without the crash', 'Watermelon-lime agua fresca — hydrating and mineral-rich', 'Coconut water with a pinch of sea salt — nature\'s sports drink'] },
        { t: 'Alkaline Juices', items: ['Green Alkalizer: celery, cucumber, spinach, lemon, ginger', 'Red Cleanser: beet, carrot, apple, ginger — powerful liver support', 'Tropical Healer: pineapple, turmeric, coconut water, black pepper', 'Berry Antioxidant: mixed berries, pomegranate, lemon, water'] },
        { t: 'Evening Wind-Down', items: ['Chamomile tea with raw honey — promotes restful sleep', 'Tart cherry juice diluted — natural melatonin source', 'Warm almond milk with nutmeg and vanilla — soothing'] },
      ],
      tip: 'Replace one acidic drink per week with an alkaline alternative. Within a month, you won\'t miss the old ones.',
    },
  },
  {
    id: 'sleep-quiz', release: '2027-06-29', type: 'quiz',
    title: 'Sleep Quality Assessment', desc: 'Poor sleep sabotages weight loss. How is yours really?',
    icon: 'Moon', iconColor: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100',
    content: {
      intro: 'Sleep is when your body burns fat, repairs muscle, and resets hormones. Poor sleep can completely stall weight loss even with perfect diet and exercise.',
      questions: [
        { q: 'How long does it take you to fall asleep?', a: ['Under 15 minutes', '15-30 minutes', '30-60 minutes', 'Over an hour'], p: [1, 2, 3, 4] },
        { q: 'How often do you wake up during the night?', a: ['Rarely or never', 'Once', '2-3 times', 'More than 3 times'], p: [1, 2, 3, 4] },
        { q: 'How do you feel when you wake up?', a: ['Refreshed and energized', 'OK but could sleep more', 'Groggy and slow', 'Exhausted'], p: [1, 2, 3, 4] },
        { q: 'How many hours do you typically sleep?', a: ['7-9 hours', '6-7 hours', '5-6 hours', 'Less than 5 hours'], p: [1, 2, 3, 4] },
        { q: 'Do you use screens within 1 hour of bedtime?', a: ['Never', 'Sometimes', 'Most nights', 'Right until sleep'], p: [1, 2, 3, 4] },
        { q: 'Is your bedroom dark and cool?', a: ['Completely dark and cool', 'Mostly dark', 'Some light and variable temp', 'Light and warm'], p: [1, 2, 3, 4] },
        { q: 'Do you consume caffeine after 2pm?', a: ['Never', 'Rarely', 'Sometimes', 'Daily'], p: [1, 2, 3, 4] },
        { q: 'Do you have a consistent sleep schedule?', a: ['Same time every night', 'Mostly consistent', 'Varies by 1-2 hours', 'Completely irregular'], p: [1, 2, 3, 4] },
      ],
      results: [
        { max: 12, t: 'Excellent Sleeper', d: 'Your sleep habits are strong! This supports your weight loss and overall health beautifully.', tips: ['Maintain your current routine', 'Your body is recovering optimally'] },
        { max: 20, t: 'Decent Sleep', d: 'Room for improvement, but you\'re not in crisis. Small tweaks can make a big difference.', tips: ['Set a consistent bedtime 7 days a week', 'No screens 30 min before bed', 'Keep your room below 68°F/20°C'] },
        { max: 28, t: 'Poor Sleep', d: 'Your sleep quality is significantly impacting your health and weight loss. This needs attention.', tips: ['Create a strict wind-down routine', 'No caffeine after noon', 'Black-out curtains and cool room', 'Check the Sleep Guide in Tools'] },
        { max: 32, t: 'Sleep Crisis', d: 'Your sleep deprivation is likely the #1 factor blocking your results. Poor sleep raises cortisol by 37%.', tips: ['This is your top priority', 'See a doctor if issues persist 2+ weeks', 'Follow every tip in the Sleep Guide', 'Consider magnesium supplement before bed'] },
      ],
    },
  },

  // ===== JULY 2027 =====
  {
    id: 'food-combining', release: '2027-07-06', type: 'guide',
    title: 'Food Combining Guide', desc: 'Some food pairs boost absorption. Others cause bloating. Learn which.',
    icon: 'Layers', iconColor: 'text-teal-500', bg: 'bg-teal-50', border: 'border-teal-100',
    content: {
      intro: 'The order and combination of foods affects digestion, nutrient absorption, and bloating. Strategic food combining can reduce gas, improve energy, and support weight loss.',
      sections: [
        { t: 'Great Combinations', items: ['Iron + Vitamin C: spinach salad with lemon dressing', 'Fat + Fat-soluble vitamins: carrots with olive oil or avocado', 'Turmeric + Black pepper: increases curcumin absorption by 2000%', 'Protein + Fiber: chicken with vegetables — slow, steady digestion', 'Green tea + Lemon: vitamin C increases catechin absorption 6x'] },
        { t: 'Combinations to Avoid', items: ['Fruit + Heavy meals: fruit digests fast and ferments when trapped behind slow food', 'Protein + Starch together in large amounts: different enzymes compete', 'Milk + Fruit: causes curdling and bloating for many people', 'Cold water + Meals: slows digestive enzyme activity'] },
        { t: 'Timing Rules', items: ['Eat fruit 30 minutes before meals, never after', 'Drink water 30 minutes before eating, not during', 'Wait 2-3 hours between different food groups if bloating is an issue', 'Eat your greens first — they prep the stomach for heavier foods'] },
        { t: 'Alkaline Pairing Tips', items: ['Pair alkaline foods with mildly acidic for balance', 'Always include something raw with cooked meals', 'Add healthy fat to every vegetable dish for absorption', 'Fermented foods paired with any meal improve digestion'] },
      ],
      tip: 'If you experience bloating regularly, try following these combining rules strictly for 2 weeks. Most people see dramatic improvement.',
    },
  },
  {
    id: 'metabolism-tips', release: '2027-07-13', type: 'guide',
    title: 'Metabolism Booster Tips', desc: '15 proven ways to speed up your metabolism naturally.',
    icon: 'TrendingUp', iconColor: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100',
    content: {
      intro: 'Your metabolism isn\'t fixed. These 15 evidence-based strategies can increase your metabolic rate by 15-30%, helping you burn more calories even at rest.',
      sections: [
        { t: 'Diet Strategies', items: ['Eat enough protein — your body burns 20-30% of protein calories digesting it', 'Never skip breakfast (or your first meal) — it kickstarts metabolism', 'Eat spicy foods — capsaicin boosts metabolism for hours', 'Drink cold water — your body burns calories heating it to body temp', 'Don\'t crash diet — severe restriction drops metabolism by 23%'] },
        { t: 'Movement Strategies', items: ['Build muscle — each pound burns 6 calories/day at rest vs 2 for fat', 'HIIT workouts — afterburn effect lasts 24-48 hours', 'Walk after meals — prevents blood sugar spikes that slow metabolism', 'Stand more — standing burns 50% more calories than sitting', 'Fidget — yes, fidgeting burns an extra 350 calories/day in studies'] },
        { t: 'Lifestyle Strategies', items: ['Sleep 7-8 hours — sleep deprivation reduces metabolic rate by 8%', 'Manage stress — cortisol literally tells your body to store fat', 'Get morning sunlight — sets your circadian rhythm for optimal metabolism', 'Cold exposure — cold showers activate brown fat which burns calories', 'Stay hydrated — even mild dehydration slows metabolism by 3%'] },
      ],
      tip: 'Stack these strategies — doing 5-6 of them consistently creates a compound effect that\'s far more powerful than any single change.',
    },
  },
  {
    id: 'body-fat-calculator', release: '2027-07-20', type: 'calculator',
    title: 'Body Fat Calculator', desc: 'Estimate your body fat percentage using simple measurements.',
    icon: 'Target', iconColor: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100',
    content: {
      intro: 'Body fat percentage tells you more than weight alone. Two people at the same weight can look completely different based on their fat vs muscle ratio. Use this estimate to track your true composition.',
      inputs: [
        { id: 'waist', label: 'Waist (at navel)', unit: 'in', ph: '32' },
        { id: 'hips', label: 'Hips (widest point)', unit: 'in', ph: '40' },
        { id: 'neck', label: 'Neck (at narrowest)', unit: 'in', ph: '14' },
        { id: 'height_in', label: 'Height (total inches)', unit: 'in', ph: '66' },
      ],
      formula: 'bodyfat',
      resultLabel: 'Estimated body fat',
      tips: [
        '10-20%: Athletic (for women: 18-28%)',
        '21-24%: Fitness (for women: 25-31%)',
        '25-31%: Average (for women: 32-39%)',
        '32%+: Above average (for women: 40%+)',
        'Focus on the trend, not any single measurement',
      ],
    },
  },
  {
    id: 'pantry-essentials', release: '2027-07-27', type: 'guide',
    title: 'Alkaline Pantry Essentials', desc: 'Stock your kitchen with these 25 items and never fall off track.',
    icon: 'ShoppingBag', iconColor: 'text-violet-500', bg: 'bg-violet-50', border: 'border-violet-100',
    content: {
      intro: 'Your environment determines your behavior. If your pantry is stocked with alkaline essentials, you\'ll eat alkaline by default — no willpower needed.',
      sections: [
        { t: 'Staples (Always Have These)', items: ['Extra virgin olive oil and coconut oil', 'Apple cider vinegar (raw, with "the mother")', 'Himalayan pink salt and black pepper', 'Lemons and limes (buy weekly)', 'Raw honey or maple syrup (small amounts)', 'Herbal teas (green tea, chamomile, ginger, peppermint)'] },
        { t: 'Nuts, Seeds & Grains', items: ['Raw almonds and walnuts', 'Chia seeds and flaxseed (ground)', 'Hemp seeds and pumpkin seeds', 'Quinoa and millet', 'Oats (steel-cut or rolled)', 'Coconut flakes (unsweetened)'] },
        { t: 'Spice Rack Essentials', items: ['Turmeric (ground and fresh root)', 'Ginger (ground and fresh root)', 'Cinnamon, cumin, and cayenne', 'Garlic (fresh cloves)', 'Oregano, basil, and rosemary', 'Black pepper (always freshly ground)'] },
        { t: 'Fridge & Freezer', items: ['Leafy greens (spinach, kale, arugula)', 'Avocados (buy firm, they\'ll ripen)', 'Berries (frozen are fine and cheaper)', 'Almond milk or oat milk (unsweetened)', 'Hummus and tahini', 'Fermented foods (sauerkraut, kimchi)'] },
      ],
      tip: 'Do one big alkaline pantry restock per month. When these items are always available, healthy eating becomes the path of least resistance.',
    },
  },

  // ===== AUGUST 2027 =====
  {
    id: 'anti-bloating', release: '2027-08-03', type: 'guide',
    title: 'Anti-Bloating Guide', desc: 'Feel flat and comfortable — fix bloating at the root cause.',
    icon: 'Shield', iconColor: 'text-teal-500', bg: 'bg-teal-50', border: 'border-teal-100',
    content: {
      intro: 'Bloating isn\'t normal — it\'s a signal. Whether it\'s food sensitivities, poor digestion, or gut imbalance, this guide helps you identify and eliminate the root cause.',
      sections: [
        { t: 'Common Causes', items: ['Eating too fast (swallowing air)', 'Food sensitivities (dairy, gluten, FODMAPs)', 'Gut bacteria imbalance (dysbiosis)', 'Dehydration (body retains water when deprived)', 'Excess sodium from processed foods', 'Hormonal fluctuations (especially pre-period)'] },
        { t: 'Quick Fixes (Within Hours)', items: ['Peppermint or ginger tea — relaxes gut muscles', 'Walk for 15-20 minutes — stimulates digestion', 'Activated charcoal (occasionally, not daily)', 'Lie on your left side — aligns colon for gas release', 'Gentle belly massage clockwise — follows digestive path'] },
        { t: 'Long-Term Solutions', items: ['Identify trigger foods with a 2-week elimination diet', 'Chew food thoroughly (20-30 chews per bite)', 'Don\'t drink large amounts of water during meals', 'Add digestive enzymes if bloating persists after meals', 'Increase fiber gradually — too fast causes MORE bloating'] },
        { t: 'Foods That Reduce Bloating', items: ['Cucumber — natural diuretic, reduces water retention', 'Ginger — speeds up stomach emptying', 'Fennel — relaxes GI tract muscles', 'Papaya — papain enzyme breaks down protein', 'Asparagus — natural diuretic and prebiotic'] },
      ],
      tip: 'Keep a food-symptom diary for 2 weeks. Write down everything you eat and how your stomach feels 1-2 hours later. Patterns will emerge quickly.',
    },
  },
  {
    id: 'immune-booster', release: '2027-08-10', type: 'guide',
    title: 'Immune Booster Guide', desc: 'Build a bulletproof immune system with food, habits & supplements.',
    icon: 'Shield', iconColor: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100',
    content: {
      intro: 'A strong immune system isn\'t just about not getting sick — it\'s about your body functioning at peak performance, including fat metabolism and energy production.',
      sections: [
        { t: 'Top Immune-Boosting Foods', items: ['Citrus fruits — vitamin C stimulates white blood cell production', 'Red bell peppers — 3x more vitamin C than oranges', 'Garlic — allicin compound directly fights infections', 'Ginger — anti-inflammatory and antioxidant powerhouse', 'Spinach — vitamin C + beta-carotene + antioxidants', 'Almonds — vitamin E for immune cell function'] },
        { t: 'Daily Immune Habits', items: ['Sleep 7-8 hours — your immune system rebuilds during sleep', 'Manage stress — chronic stress suppresses immunity by 40%', 'Exercise moderately — 30 min of walking boosts immune cells', 'Stay hydrated — your lymphatic system needs water to function', 'Get sunlight — vitamin D is critical for immune function'] },
        { t: 'Gut-Immune Connection', items: ['70% of your immune system lives in your gut', 'Probiotics (fermented foods) feed immune-supporting bacteria', 'Prebiotics (garlic, onion, banana) feed the good bacteria', 'Avoid antibiotics unless absolutely necessary'] },
        { t: 'Supplement Support', items: ['Vitamin D3 (2000-5000 IU daily if deficient)', 'Zinc (15-30mg during cold/flu season)', 'Vitamin C (500-1000mg daily)', 'Elderberry — reduces cold duration by 2 days'] },
      ],
      tip: 'Your immune system and your weight loss journey support each other. A healthy immune system means better metabolism, better energy, and faster recovery.',
    },
  },
  {
    id: 'waist-hip-calculator', release: '2027-08-17', type: 'calculator',
    title: 'Waist-to-Hip Ratio', desc: 'This ratio predicts health risk better than BMI alone.',
    icon: 'Target', iconColor: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-100',
    content: {
      intro: 'Where you carry fat matters more than how much you weigh. Waist-to-hip ratio is one of the best predictors of heart disease, diabetes, and metabolic health.',
      inputs: [
        { id: 'waist', label: 'Waist circumference', unit: 'in', ph: '32' },
        { id: 'hips', label: 'Hip circumference', unit: 'in', ph: '40' },
      ],
      formula: 'whr',
      resultLabel: 'Your waist-to-hip ratio',
      tips: [
        'Women: Below 0.80 is low risk, 0.80-0.85 moderate, above 0.85 high risk',
        'This ratio decreases as you follow the AlkaLean protocol',
        'Measure at the same time of day for consistency',
        'Even small reductions in waist size dramatically improve health markers',
      ],
    },
  },
  {
    id: 'skin-health-quiz', release: '2027-08-24', type: 'quiz',
    title: 'Skin Health Assessment', desc: 'Your skin reveals what\'s happening inside. What is yours saying?',
    icon: 'Sparkles', iconColor: 'text-rose-400', bg: 'bg-rose-50', border: 'border-rose-100',
    content: {
      intro: 'Your skin is a mirror of your internal health. Breakouts, dullness, dryness, and premature aging all have root causes that can be addressed through nutrition and lifestyle.',
      questions: [
        { q: 'How would you describe your skin texture?', a: ['Smooth and even', 'Mostly smooth with rough patches', 'Uneven with bumps', 'Rough and textured overall'], p: [1, 2, 3, 4] },
        { q: 'How often do you break out?', a: ['Rarely or never', 'Occasionally (monthly)', 'Frequently (weekly)', 'Constantly'], p: [1, 2, 3, 4] },
        { q: 'Does your skin look dull or tired?', a: ['Never — it glows', 'Sometimes', 'Often', 'Always'], p: [1, 2, 3, 4] },
        { q: 'How hydrated does your skin feel?', a: ['Perfectly balanced', 'Slightly dry or oily', 'Notably dry or oily', 'Extremely dry or extremely oily'], p: [1, 2, 3, 4] },
        { q: 'Do you have dark circles under your eyes?', a: ['Never', 'Slight', 'Noticeable', 'Very dark and persistent'], p: [1, 2, 3, 4] },
        { q: 'How much water do you drink daily?', a: ['8+ glasses', '5-7 glasses', '3-4 glasses', 'Less than 3 glasses'], p: [1, 2, 3, 4] },
        { q: 'How much processed food do you eat?', a: ['Almost none', 'A little', 'Moderate amount', 'A lot'], p: [1, 2, 3, 4] },
        { q: 'How stressed are you typically?', a: ['Very low stress', 'Some stress', 'Frequently stressed', 'Chronically stressed'], p: [1, 2, 3, 4] },
      ],
      results: [
        { max: 12, t: 'Radiant Skin', d: 'Your skin health is excellent! Your internal health is reflecting beautifully on the outside.', tips: ['Keep doing what you\'re doing', 'Maintain your hydration and clean eating'] },
        { max: 20, t: 'Good with Room to Glow', d: 'Your skin is decent but not reaching its full potential. Targeted improvements will show quickly.', tips: ['Increase water to 8 glasses daily', 'Add more antioxidant-rich foods', 'Consider the Anti-Sagging Skin protocol'] },
        { max: 28, t: 'Needs Internal Work', d: 'Your skin issues likely stem from internal inflammation, dehydration, or gut health problems.', tips: ['Prioritize hydration and gut healing', 'Remove dairy for 2 weeks and observe', 'Follow the Anti-Inflammatory Foods guide', 'Get 8 hours of sleep consistently'] },
        { max: 32, t: 'Skin SOS', d: 'Your skin is signaling significant internal issues. Focus on foundation: hydration, gut health, and stress management.', tips: ['This is your body asking for help — listen', 'Complete the Spring Detox Challenge', 'Eliminate processed foods entirely', 'Activate the Anti-Sagging Skin upgrade'] },
      ],
    },
  },
  {
    id: 'healthy-fats', release: '2027-08-31', type: 'guide',
    title: 'Healthy Fats Guide', desc: 'Fat doesn\'t make you fat. The right fats actually help you lose weight.',
    icon: 'Droplet', iconColor: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100',
    content: {
      intro: 'The low-fat era was wrong. Healthy fats are essential for hormone production, brain function, nutrient absorption, and — yes — weight loss. Here\'s everything you need to know.',
      sections: [
        { t: 'Best Fat Sources', items: ['Avocado — monounsaturated fats that reduce belly fat', 'Extra virgin olive oil — anti-inflammatory oleic acid', 'Coconut oil — MCTs that boost metabolism', 'Wild salmon & sardines — omega-3 DHA and EPA', 'Almonds & walnuts — reduce hunger and cravings', 'Flaxseed & chia seeds — plant-based omega-3 ALA'] },
        { t: 'Fats to Avoid', items: ['Trans fats (partially hydrogenated oils) — NEVER eat these', 'Vegetable oils (soybean, canola, corn) — highly inflammatory', 'Margarine — processed and harmful', 'Deep-fried anything — creates toxic compounds', 'Non-fat "diet" products — usually loaded with sugar instead'] },
        { t: 'How Fat Helps Weight Loss', items: ['Keeps you full for hours (fat is the most satiating macro)', 'Stabilizes blood sugar (prevents insulin spikes and crashes)', 'Required for absorbing vitamins A, D, E, and K', 'Supports hormone production (hormones regulate fat burning)', 'Reduces inflammation (omega-3s calm the whole system)'] },
        { t: 'How Much to Eat', items: ['Aim for 25-35% of total calories from healthy fats', 'About 1-2 thumb-sized portions per meal', 'Include a variety — don\'t rely on just one source', 'Cook with coconut oil or olive oil (never vegetable oil)'] },
      ],
      tip: 'If you switched to low-fat products thinking they\'d help you lose weight, switch back to full-fat. Your hormones and satiety will thank you.',
    },
  },

  // ===== SEPTEMBER 2027 =====
  {
    id: 'fall-reset', release: '2027-09-07', type: 'challenge',
    title: 'Fall Reset Challenge', desc: '14-day autumn reset — realign your habits as the season changes.',
    icon: 'Leaf', iconColor: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100',
    content: {
      intro: 'As days get shorter and colder, your body changes. Cravings increase, motivation dips, and comfort food calls. This 14-day reset re-establishes your healthy foundation for the fall season.',
      days: [
        { t: 'Warm Lemon Morning', d: 'Restart your morning lemon water ritual. Use warm/hot water since it\'s getting cooler.', tip: 'Warm drinks in the morning boost metabolism more than cold.' },
        { t: 'Soup Season Prep', d: 'Make a big batch of alkaline vegetable soup. This is your comfort food for the week.', tip: 'Broccoli, sweet potato, ginger, and turmeric = perfect fall soup.' },
        { t: 'Movement Outdoors', d: '30-min walk in nature. Autumn colors and fresh air are free therapy.', tip: 'Layer up — cool weather actually burns more calories.' },
        { t: 'Pantry Audit', d: 'Check your pantry. Remove expired and ultra-processed items. Restock alkaline essentials.', tip: 'Fall is a great time to try new warming spices like cinnamon and clove.' },
        { t: 'Hydration Check', d: 'People drink less water in cold months. Track and ensure 8 glasses today.', tip: 'Herbal teas count toward your water intake!' },
        { t: 'Comfort Food Swap', d: 'Identify your top 3 comfort foods. Find or create an alkaline-friendly version of each.', tip: 'Cauliflower mash instead of mashed potatoes, sweet potato fries baked instead of fried.' },
        { t: 'Rest & Reflect', d: 'Journal about your year so far. What worked? What didn\'t? What do you want for the last quarter?', tip: 'Review your photo journal — you\'ve probably changed more than you think.' },
        { t: 'Immune Prep', d: 'Cold and flu season is coming. Load up on vitamin C, zinc, and probiotic-rich foods today.', tip: 'Fermented foods + citrus + garlic = immune powerhouse meal.' },
        { t: 'Sleep Reset', d: 'Earlier sunset means earlier bedtime. Aim for 9pm wind-down, 10pm lights off.', tip: 'More sleep = better hormone balance = easier weight loss.' },
        { t: 'Batch Cook Day', d: 'Prep 5 days of lunches. Warm grain bowls, soups, and roasted vegetables are perfect.', tip: 'Invest 90 minutes now, save hours during the week.' },
        { t: 'Tea Ritual', d: 'Replace afternoon coffee with herbal tea. Try green tea, rooibos, or ginger-turmeric.', tip: 'The ritual itself is calming and reduces cortisol.' },
        { t: 'Gratitude Walk', d: 'Walk for 20 minutes while mentally listing everything you\'re grateful for.', tip: 'Gratitude literally changes brain chemistry and reduces stress hormones.' },
        { t: 'Digital Boundaries', d: 'Set a phone curfew: no screens after 8pm. Read, stretch, or talk instead.', tip: 'Blue light from screens disrupts melatonin and sleep quality.' },
        { t: 'New Season, New You', d: 'Set 3 simple health goals for the fall. Write them where you\'ll see them daily.', tip: 'Simple goals: "Walk 5x/week", "Green smoothie daily", "Sleep by 10pm".' },
      ],
    },
  },
  {
    id: 'portion-control', release: '2027-09-14', type: 'guide',
    title: 'Portion Control Guide', desc: 'Your hand is the only measuring tool you need. Here\'s how.',
    icon: 'Hand', iconColor: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100',
    content: {
      intro: 'You don\'t need to weigh food or count calories. Your hand is a perfectly proportioned measuring tool that goes everywhere you go.',
      sections: [
        { t: 'The Hand Method', items: ['Palm = 1 serving of protein (chicken, fish, tofu)', 'Fist = 1 serving of vegetables (broccoli, salad, carrots)', 'Cupped hand = 1 serving of carbs (rice, pasta, fruit)', 'Thumb = 1 serving of fats (oil, butter, nut butter)', 'For women: 1 of each per meal. For men: 2 of each.'] },
        { t: 'Visual Tricks', items: ['Use smaller plates (10-inch instead of 12-inch)', 'Fill half your plate with vegetables first', 'Serve from the kitchen, not family-style at the table', 'Use tall, thin glasses instead of short, wide ones for drinks', 'Pre-portion snacks into small containers or bags'] },
        { t: 'Mindful Portions', items: ['Serve yourself 20% less than you think you want', 'Eat slowly — it takes 20 minutes for fullness signals to reach your brain', 'Stop at 80% full (the Japanese "hara hachi bu" principle)', 'Wait 10 minutes before getting seconds', 'Ask: "Am I still hungry, or just not done eating?"'] },
        { t: 'Restaurant Survival', items: ['Ask for a to-go box immediately — portion half before eating', 'Skip the bread basket', 'Choose appetizer portions as your main', 'Ask for dressing and sauces on the side', 'Share a dessert instead of ordering your own'] },
      ],
      tip: 'Most people overestimate portions by 30-50%. Using the hand method for just 2 weeks recalibrates your eyes permanently.',
    },
  },
  {
    id: 'stress-quiz', release: '2027-09-21', type: 'quiz',
    title: 'Stress Level Assessment', desc: 'Is stress secretly sabotaging your weight loss? Find out.',
    icon: 'AlertCircle', iconColor: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100',
    content: {
      intro: 'Chronic stress is the most underrated weight loss blocker. It raises cortisol, increases appetite for sugar, disrupts sleep, and stores fat specifically around your belly.',
      questions: [
        { q: 'How often do you feel overwhelmed?', a: ['Rarely', 'Sometimes', 'Frequently', 'Most of the time'], p: [1, 2, 3, 4] },
        { q: 'How well do you handle unexpected problems?', a: ['Calmly', 'Some anxiety but I manage', 'It really stresses me out', 'I often feel paralyzed'], p: [1, 2, 3, 4] },
        { q: 'Do you clench your jaw or hunch your shoulders?', a: ['Never', 'Occasionally', 'Often', 'Constantly'], p: [1, 2, 3, 4] },
        { q: 'How often do you eat due to stress (not hunger)?', a: ['Never', 'Rarely', 'Often', 'It\'s my main coping mechanism'], p: [1, 2, 3, 4] },
        { q: 'How is your patience level?', a: ['Very patient', 'Mostly patient', 'Short fuse lately', 'Irritable most of the time'], p: [1, 2, 3, 4] },
        { q: 'Do you have trouble "turning off" your mind?', a: ['No, I relax easily', 'Sometimes', 'Most nights', 'My mind races constantly'], p: [1, 2, 3, 4] },
        { q: 'How often do you take time for yourself?', a: ['Daily', 'A few times a week', 'Rarely', 'Never — there\'s no time'], p: [1, 2, 3, 4] },
        { q: 'How much control do you feel over your life?', a: ['Very in control', 'Mostly in control', 'Somewhat out of control', 'Life is happening to me'], p: [1, 2, 3, 4] },
      ],
      results: [
        { max: 12, t: 'Low Stress', d: 'You\'re managing stress well! This is great news for your weight loss — cortisol isn\'t blocking you.', tips: ['Keep your current stress management practices', 'Stress can creep up — stay proactive'] },
        { max: 20, t: 'Moderate Stress', d: 'Some stress is normal, but yours is edging into territory that could affect your results.', tips: ['Add daily breathing exercises (even 2 minutes helps)', 'Set boundaries with work and obligations', 'Walk daily — it\'s the best stress reducer'] },
        { max: 28, t: 'High Stress', d: 'Your stress levels are significantly impacting your health, sleep, and weight loss efforts.', tips: ['Stress management is now your #1 health priority', 'Practice the breathing exercises guide daily', 'Reduce commitments where possible', 'Consider yoga, meditation, or therapy'] },
        { max: 32, t: 'Burnout Warning', d: 'You\'re in or near burnout territory. No amount of perfect eating will overcome this level of cortisol.', tips: ['Seek professional support if needed', 'Something in your life needs to change', 'Start with sleep and breathing — small steps', 'Be gentle with yourself about weight loss goals right now'] },
      ],
    },
  },
  {
    id: 'fiber-foods', release: '2027-09-28', type: 'guide',
    title: 'Fiber-Rich Foods Guide', desc: 'Fiber is the unsung hero of weight loss. Most people eat half enough.',
    icon: 'Wheat', iconColor: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100',
    content: {
      intro: 'Fiber keeps you full, feeds your good gut bacteria, stabilizes blood sugar, and sweeps toxins from your body. You need 25-35g daily — most people get 10-15g.',
      sections: [
        { t: 'Best Fiber Sources', items: ['Chia seeds — 10g per 2 tbsp (the champion!)', 'Lentils — 15g per cup', 'Black beans — 15g per cup', 'Avocado — 10g per avocado', 'Broccoli — 5g per cup', 'Oats — 4g per cup cooked'] },
        { t: 'Soluble Fiber (Absorbs Water)', items: ['Oats, barley, and chia seeds', 'Apples, citrus fruits, and berries', 'Sweet potatoes and carrots', 'Lentils and beans', 'Benefits: lowers cholesterol, stabilizes blood sugar, keeps you full'] },
        { t: 'Insoluble Fiber (Adds Bulk)', items: ['Whole grains and bran', 'Nuts and seeds', 'Dark leafy greens', 'Cauliflower and green beans', 'Benefits: prevents constipation, removes toxins, promotes regularity'] },
        { t: 'How to Increase Without Bloating', items: ['Add 5g more per week — never jump suddenly', 'Drink extra water with every fiber increase', 'Cook beans well and soak overnight before cooking', 'Start with soluble fiber (gentler on the gut)', 'Ground flaxseed is easier to digest than whole'] },
      ],
      tip: 'The easiest hack: add 2 tbsp of chia seeds to your morning water or smoothie. That\'s 10g of fiber before you even eat breakfast.',
    },
  },

  // ===== OCTOBER 2027 =====
  {
    id: 'collagen-recipes', release: '2027-10-05', type: 'guide',
    title: 'Collagen Booster Recipes', desc: '10 recipes that naturally boost collagen production for firm skin.',
    icon: 'Sparkles', iconColor: 'text-pink-500', bg: 'bg-pink-50', border: 'border-pink-100',
    content: {
      intro: 'As you lose weight, skin firmness matters. These recipes are specifically designed to boost your body\'s natural collagen production using foods rich in vitamin C, zinc, copper, and amino acids.',
      sections: [
        { t: 'Bone Broth Recipes', items: ['Classic Healing Broth: chicken bones, ACV, onion, celery, garlic — simmer 12-24 hours', 'Spiced Broth: add turmeric, ginger, and black pepper to classic broth', 'Broth Soup: add kale, sweet potato, and lentils to warm broth'] },
        { t: 'Vitamin C Powerhouse Meals', items: ['Citrus salad: orange, grapefruit, pomegranate, mint, olive oil', 'Bell pepper stir-fry: red peppers, broccoli, snap peas with sesame', 'Berry smoothie bowl: strawberries, kiwi, cacao nibs, hemp seeds'] },
        { t: 'Zinc & Copper Rich Dishes', items: ['Pumpkin seed pesto: blend pumpkin seeds, basil, olive oil, garlic', 'Cashew cream: blend soaked cashews, lemon, nutritional yeast', 'Dark chocolate avocado mousse: avocado, cacao, dates, vanilla'] },
        { t: 'Complete Collagen Meals', items: ['Salmon with roasted sweet potato and sautéed kale', 'Lentil soup with tomatoes, spinach, and lemon juice', 'Avocado toast with cherry tomatoes, hemp seeds, and lemon zest'] },
      ],
      tip: 'Pair these recipes with the Anti-Sagging Skin upgrade for maximum collagen support.',
    },
  },
  {
    id: 'evening-routine', release: '2027-10-12', type: 'guide',
    title: 'Evening Routine Guide', desc: 'What you do before bed determines how you feel tomorrow.',
    icon: 'Moon', iconColor: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100',
    content: {
      intro: 'Your evening routine sets up tomorrow\'s success. Poor evenings lead to poor sleep, which leads to higher cortisol, more cravings, and less willpower. Fix your evenings, fix everything.',
      sections: [
        { t: '3 Hours Before Bed', items: ['Finish your last meal — give your body time to digest', 'No caffeine (even dark chocolate has some)', 'Light walk after dinner (10-15 minutes)', 'Dim the lights in your home — signals melatonin production'] },
        { t: '1 Hour Before Bed', items: ['Screen curfew — put phone in another room', 'Warm herbal tea (chamomile, valerian, or passionflower)', 'Gentle stretching or restorative yoga (5-10 min)', 'Prep tomorrow: lay out clothes, pack lunch, set intentions'] },
        { t: '30 Minutes Before Bed', items: ['Skincare routine (use this as a mindful ritual)', 'Journal: 3 wins from today + 1 thing to improve', 'Read a physical book (not on a screen)', '4-7-8 breathing: 4 cycles to activate parasympathetic system'] },
        { t: 'Sleep Environment', items: ['Room temperature: 65-68°F (18-20°C)', 'Complete darkness (blackout curtains or sleep mask)', 'No electronics in the bedroom if possible', 'White noise or nature sounds if needed'] },
      ],
      tip: 'You don\'t need to do everything at once. Start with the screen curfew — that single change improves sleep quality more than anything else.',
    },
  },
  {
    id: 'metabolism-quiz', release: '2027-10-19', type: 'quiz',
    title: 'Metabolism Type Quiz', desc: 'Are you a fast, slow, or mixed metabolizer? It changes everything.',
    icon: 'Flame', iconColor: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100',
    content: {
      intro: 'Your metabolic type influences how you process food, what ratios of macronutrients work best for you, and why certain diets work for some people but not others.',
      questions: [
        { q: 'What happens when you skip breakfast?', a: ['I feel fine until lunch', 'I get a bit hungry by 11am', 'I feel shaky and irritable by 10am', 'I feel terrible and can\'t function'], p: [1, 2, 3, 4] },
        { q: 'Which meal satisfies you most?', a: ['Light salad or fruit', 'Balanced plate', 'Protein-heavy meal', 'Rich, fatty meal'], p: [1, 2, 3, 4] },
        { q: 'How do you feel after eating a steak?', a: ['Heavy and sluggish', 'Comfortable', 'Energized', 'Still hungry for more'], p: [1, 2, 3, 4] },
        { q: 'What\'s your body type closest to?', a: ['Naturally lean, hard to gain weight', 'Athletic, medium build', 'Soft, gain weight easily', 'Stocky, strong build'], p: [1, 2, 3, 4] },
        { q: 'How often do you feel hungry?', a: ['Only at mealtimes', 'Moderate — regular intervals', 'Frequently between meals', 'Almost constantly'], p: [1, 2, 3, 4] },
        { q: 'What do you crave most?', a: ['Fruits and sweets', 'Varies — no strong pattern', 'Salty and savory foods', 'Rich, creamy, fatty foods'], p: [1, 2, 3, 4] },
        { q: 'How is your energy throughout the day?', a: ['Steady all day', 'Good with mild afternoon dip', 'Peaks and crashes', 'Low energy overall'], p: [1, 2, 3, 4] },
        { q: 'How do you handle cold weather?', a: ['I get cold easily', 'I\'m usually comfortable', 'I run warm', 'I rarely feel cold'], p: [1, 2, 3, 4] },
      ],
      results: [
        { max: 12, t: 'Fast Oxidizer (Carb Type)', d: 'You burn through food quickly. You do well with more carbohydrates and lighter proteins. Think Mediterranean-style eating.', tips: ['60% carbs, 25% protein, 15% fat', 'Eat complex carbs: sweet potato, quinoa, oats', 'Smaller, more frequent meals work best', 'Your AlkaLean shots with fruit are ideal for you'] },
        { max: 20, t: 'Mixed Metabolizer', d: 'You\'re balanced and adaptable. A moderate approach to all macronutrients works best for you.', tips: ['40% carbs, 30% protein, 30% fat', 'Variety is your friend — mix it up', 'Listen to your body — it\'ll tell you what it needs', 'The standard AlkaLean protocol is perfect for you'] },
        { max: 28, t: 'Slow Oxidizer (Protein Type)', d: 'You need more protein and healthy fats to feel satisfied. Carbs alone leave you hungry and crashing.', tips: ['30% carbs, 40% protein, 30% fat', 'Start meals with protein, add carbs last', 'Healthy fats are essential for your satiety', 'Intermittent fasting may work well for you'] },
        { max: 32, t: 'Deep Slow Oxidizer', d: 'You have a strong need for protein and fat. Light or carb-heavy meals leave you unsatisfied and craving.', tips: ['25% carbs, 40% protein, 35% fat', 'Never skip protein at any meal', 'Avocado, nuts, and olive oil are your staples', 'Eat before you get hungry — your blood sugar crashes fast'] },
      ],
    },
  },
  {
    id: 'plateau-breaker', release: '2027-10-26', type: 'guide',
    title: 'Plateau Breaker Guide', desc: 'Stuck? 10 proven strategies to restart weight loss when it stalls.',
    icon: 'TrendingUp', iconColor: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100',
    content: {
      intro: 'Plateaus are normal and expected. Your body is adapting — which means your strategy needs to adapt too. These 10 strategies have helped thousands of AlkaLean users break through stalls.',
      sections: [
        { t: 'Diet Adjustments', items: ['Zigzag calories: alternate between lower and higher calorie days', 'Carb cycling: 2 low-carb days, 1 moderate day, repeat', 'Add more protein — increase by 20% for 2 weeks', 'Check hidden calories: sauces, drinks, "healthy" snacks add up', 'Try a 24-hour fast (once) to reset insulin sensitivity'] },
        { t: 'Movement Changes', items: ['Switch your exercise type — your body adapts to routine', 'Add HIIT: 20 minutes, 2-3x per week', 'Increase daily steps to 10,000+', 'Try cold exposure: cold showers activate brown fat', 'Walk after every meal to improve blood sugar response'] },
        { t: 'Recovery & Hormones', items: ['Sleep more — aim for 8+ hours during plateaus', 'Reduce stress — cortisol is the #1 plateau culprit', 'Check your thyroid if plateau lasts 6+ weeks', 'Eat MORE for 3-5 days — counterintuitive but can reset metabolism', 'Drink more water — dehydration stalls fat burning'] },
      ],
      tip: 'Most plateaus break within 1-2 weeks with these strategies. The worst thing you can do is drastically cut calories — that makes it worse.',
    },
  },

  // ===== NOVEMBER 2027 =====
  {
    id: 'supplement-tracker', release: '2027-11-02', type: 'tracker',
    title: 'Supplement Tracker', desc: 'Never forget your vitamins — track what you take daily.',
    icon: 'Pill', iconColor: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100',
    content: {
      intro: 'Supplements only work when you take them consistently. Use this tracker to log your daily vitamins, minerals, and supplements alongside your AlkaLean protocol.',
      fields: [
        { id: 'alkalean', label: 'AlkaLean Shot', unit: '' },
        { id: 'vitamind', label: 'Vitamin D', unit: '' },
        { id: 'omega3', label: 'Omega-3', unit: '' },
        { id: 'probiotic', label: 'Probiotic', unit: '' },
        { id: 'other', label: 'Other Supplements', unit: '' },
      ],
      key: 'alkalean_supplement_tracker',
      checkbox: true,
    },
  },
  {
    id: 'holiday-survival', release: '2027-11-09', type: 'guide',
    title: 'Holiday Survival Guide', desc: 'Enjoy the holidays without undoing your progress. It IS possible.',
    icon: 'Gift', iconColor: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100',
    content: {
      intro: 'The average person gains 5-10 lbs during the holiday season. But you\'re not average. With these strategies, you can enjoy celebrations while keeping your results intact.',
      sections: [
        { t: 'Before the Party', items: ['Never go hungry — eat a protein-rich snack 30 minutes before', 'Drink 2 glasses of water before leaving home', 'Decide in advance what you\'ll eat (and what you\'ll skip)', 'Take your AlkaLean shot — it primes your digestion'] },
        { t: 'At the Table', items: ['Fill half your plate with vegetables first', 'Eat protein before carbs — slows blood sugar spike', 'Choose your favorite treats — but only 2-3, not everything', 'Eat slowly and savor — holiday food should be enjoyed, not inhaled', 'Put your fork down between bites and actually taste the food'] },
        { t: 'Alcohol Strategy', items: ['Alternate every alcoholic drink with a glass of water', 'Choose wine or clear spirits over beer and cocktails', 'Avoid sugary mixers — use soda water and lime instead', 'Set a 2-drink maximum and stick to it', 'Alcohol lowers inhibitions AND increases appetite — stay aware'] },
        { t: 'The Day After', items: ['Don\'t "punish" yourself with extreme dieting', 'Return to normal eating immediately — one day won\'t ruin you', 'Lemon water first thing, then a green smoothie', 'Walk for 30 minutes to boost digestion and mood', 'The goal is MAINTENANCE during holidays, not perfection'] },
      ],
      tip: 'Remember: it\'s not what you eat between Thanksgiving and New Year\'s that matters — it\'s what you eat between New Year\'s and Thanksgiving.',
    },
  },
  {
    id: 'nutrition-quiz', release: '2027-11-16', type: 'quiz',
    title: 'Nutrition IQ Quiz', desc: 'How much do you really know about nutrition? Some answers will surprise you.',
    icon: 'Brain', iconColor: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100',
    content: {
      intro: 'Nutrition science is full of myths and outdated advice. Test your knowledge with these questions — you might be surprised by some of the answers.',
      questions: [
        { q: 'Which has more protein per calorie?', a: ['Chicken breast', 'Broccoli', 'Almonds', 'Eggs'], p: [3, 2, 0, 1] },
        { q: 'What\'s the best time to eat fruit?', a: ['Never — fruit is sugar', 'On an empty stomach', 'With a meal', 'Before bed'], p: [0, 3, 1, 0] },
        { q: 'Which fat is WORST for your health?', a: ['Saturated fat', 'Trans fat', 'Monounsaturated fat', 'Polyunsaturated fat'], p: [1, 3, 0, 0] },
        { q: 'How much of your immune system is in your gut?', a: ['20%', '40%', '55%', '70%'], p: [0, 1, 2, 3] },
        { q: 'What happens to metabolism when you crash diet?', a: ['It speeds up', 'It stays the same', 'It slows down temporarily', 'It slows down long-term'], p: [0, 0, 1, 3] },
        { q: 'Which nutrient deficiency is most linked to weight gain?', a: ['Vitamin C', 'Vitamin D', 'Iron', 'Vitamin A'], p: [0, 3, 1, 0] },
        { q: 'Brown rice vs white rice — what\'s the main difference?', a: ['Calories', 'Fiber and minerals', 'Protein', 'Fat content'], p: [0, 3, 0, 0] },
        { q: 'What\'s the minimum water needed for the body to burn fat?', a: ['4 glasses', '6 glasses', '8 glasses', 'Water doesn\'t affect fat burning'], p: [0, 1, 3, 0] },
      ],
      results: [
        { max: 8, t: 'Nutrition Novice', d: 'No shame — most nutrition "common knowledge" is actually wrong. You\'re learning the truth now!', tips: ['Read through the food guides in Tools', 'Focus on the basics: whole foods, water, vegetables'] },
        { max: 16, t: 'Nutrition Aware', d: 'You know more than the average person. Keep building on this foundation.', tips: ['Dig deeper into the guides on inflammation and gut health', 'Start reading ingredient labels on everything'] },
        { max: 24, t: 'Nutrition Savvy', d: 'You really know your stuff! This knowledge is powering your AlkaLean results.', tips: ['Share what you know with others', 'Experiment with advanced strategies like carb cycling'] },
      ],
    },
  },
  {
    id: 'detox-bath', release: '2027-11-23', type: 'guide',
    title: 'Detox Bath Recipes', desc: '8 therapeutic baths that pull toxins, ease pain & promote sleep.',
    icon: 'Droplets', iconColor: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-100',
    content: {
      intro: 'Your skin is your largest detox organ. A properly prepared detox bath can draw out toxins through your pores, relax muscles, reduce inflammation, and dramatically improve sleep quality.',
      sections: [
        { t: 'Classic Epsom Salt Detox', items: ['2 cups Epsom salt in hot bath', 'Soak 20-40 minutes', 'Magnesium absorbs through skin, reducing stress and pain', 'Best done 1-2 hours before bed'] },
        { t: 'Apple Cider Vinegar Bath', items: ['1-2 cups raw ACV in warm bath', 'Balances skin pH and kills bacteria', 'Soothes eczema, rashes, and body odor', 'Rinse after if the smell bothers you'] },
        { t: 'Baking Soda Bath', items: ['½ cup baking soda in warm bath', 'Alkalizes the body through skin absorption', 'Relieves itching, skin irritation, and UTI discomfort', 'Can combine with Epsom salt for a power combo'] },
        { t: 'Specialty Baths', items: ['Ginger Bath: 1 tbsp ground ginger — induces sweating and boosts circulation', 'Lavender Bath: 10 drops lavender oil — calming and sleep-promoting', 'Green Tea Bath: 5 green tea bags — antioxidant soak for skin', 'Clay Bath: ½ cup bentonite clay — heavy metal and toxin extraction', 'Oatmeal Bath: 1 cup colloidal oatmeal — soothes inflammation'] },
      ],
      tip: 'Take a detox bath 2-3 times per week. Always hydrate well before and after. Start with 20 minutes and work up to 40.',
    },
  },
  {
    id: 'symptom-tracker', release: '2027-11-30', type: 'tracker',
    title: 'Symptom Tracker', desc: 'Track symptoms alongside your protocol — connect the dots.',
    icon: 'Clipboard', iconColor: 'text-red-400', bg: 'bg-red-50', border: 'border-red-100',
    content: {
      intro: 'Tracking symptoms alongside your diet and habits reveals cause-and-effect relationships that you\'d otherwise miss. Many AlkaLean users discover their triggers within 2 weeks of tracking.',
      fields: [
        { id: 'bloating', label: 'Bloating', unit: '/10' },
        { id: 'headache', label: 'Headache', unit: '/10' },
        { id: 'fatigue', label: 'Fatigue', unit: '/10' },
        { id: 'joint_pain', label: 'Joint Pain', unit: '/10' },
        { id: 'skin', label: 'Skin Issues', unit: '/10' },
      ],
      key: 'alkalean_symptom_tracker',
      scaleMax: 10,
    },
  },

  // ===== DECEMBER 2027 =====
  {
    id: 'year-review', release: '2027-12-07', type: 'special',
    title: 'Year in Review', desc: 'See how far you\'ve come — your complete 2027 AlkaLean journey.',
    icon: 'BarChart', iconColor: 'text-violet-500', bg: 'bg-violet-50', border: 'border-violet-100',
    content: {
      intro: 'You\'ve been on an incredible journey this year. This page shows your stats, achievements, and progress across all the tools you\'ve used.',
      type: 'year-review',
    },
  },
  {
    id: 'goal-setter', release: '2027-12-14', type: 'special',
    title: '2028 Goals & Intentions', desc: 'Set your health and wellness goals for the new year ahead.',
    icon: 'Star', iconColor: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100',
    content: {
      intro: 'The best time to set goals is when you\'re already in momentum. Use this tool to set your 2028 health, body, and wellness intentions — with the confidence of a full year of AlkaLean behind you.',
      type: 'goal-setter',
    },
  },
];

export const EXISTING_FEATURES = [
  { id: 'meal-planner', title: 'Meal Planner', desc: 'Weekly alkaline meals — breakfast, lunch, dinner & snacks.', path: '/meals', icon: 'UtensilsCrossed', iconColor: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', release: '2026-11-14' },
  { id: 'photo-journal', title: 'Photo Journal', desc: 'Track your visual transformation with progress photos.', path: '/photos', icon: 'Camera', iconColor: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100', release: '2026-11-07' },
  { id: 'weekly-challenge', title: 'Weekly Challenge', desc: 'A new challenge every week to build habits.', path: '/challenge', icon: 'Trophy', iconColor: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', release: '2026-10-01' },
  { id: 'extended-protocol', title: '180-Day Extended Protocol', desc: 'Daily shots, recipes, and challenges — 6 full months.', path: '/extended', icon: 'Target', iconColor: 'text-[#D4874D]', bg: 'bg-[#FEF0E4]', border: 'border-[#D4874D]/20', release: '2026-10-01' },
  { id: 'diagnostic', title: 'Results Diagnostic', desc: 'Completed 30 days without results? Find out why.', path: '/diagnostic', icon: 'ClipboardCheck', iconColor: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', release: '2026-10-01' },
];

export const releaseDate = (u) => new Date(u.release + 'T00:00:00');

export function getReleasedUpdates() {
  const now = new Date();
  now.setHours(23, 59, 59);
  return UPDATES.filter(u => releaseDate(u) <= now);
}

export function getLatestUpdate() {
  const released = getReleasedUpdates();
  return released.length > 0 ? released[released.length - 1] : null;
}

export function getNextUpdate() {
  const now = new Date();
  now.setHours(23, 59, 59);
  return UPDATES.find(u => releaseDate(u) > now) || null;
}

export function getUpdatesByMonth() {
  const now = new Date();
  now.setHours(23, 59, 59);
  const released = UPDATES.filter(u => releaseDate(u) <= now);
  const months = {};
  released.forEach(u => {
    const d = releaseDate(u);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    if (!months[key]) months[key] = { label, items: [] };
    months[key].items.push(u);
  });
  return Object.entries(months).sort(([a], [b]) => b.localeCompare(a)).map(([, v]) => v);
}
