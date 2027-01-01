// Plain-language warnings for ingredients that interact with common conditions or medication.
const RULES = [
  [/ashwagandha/i, 'Ashwagandha: avoid with thyroid or liver problems, sedatives, or in pregnancy.'],
  [/licorice/i, 'Licorice root: avoid with high blood pressure, heart or kidney problems.'],
  [/black cohosh/i, 'Black cohosh: avoid with liver problems or a history of breast cancer.'],
  [/dong quai/i, 'Dong quai: avoid with blood thinners or a history of breast cancer.'],
  [/red clover|fenugreek|shatavari|maca/i, 'This herb may affect hormones: avoid it with a hormone-sensitive cancer, and ask your doctor if you take hormones.'],
  [/vitex|chasteberry/i, 'Chasteberry: avoid with birth control, hormone therapy or in pregnancy.'],
  [/evening primrose|reishi|black seed/i, 'This one can thin the blood or lower blood pressure: check with your doctor if you take medication for either.'],
  [/rhodiola|passionflower/i, 'Avoid with antidepressants or sedatives unless your doctor agrees.'],
  [/berberine/i, 'Berberine: avoid with diabetes medication or in pregnancy. It interacts with many drugs.'],
  [/grapefruit/i, 'Grapefruit interacts with many medicines, including some for cholesterol and blood pressure. Check your leaflet.'],
  [/baking soda/i, 'Baking soda is high in sodium: skip it with high blood pressure, heart or kidney problems, and take it 2 hours away from medication.'],
  [/pink salt/i, 'Extra salt: skip it with high blood pressure, heart or kidney problems.'],
  [/dandelion/i, 'Dandelion root: avoid with diuretics, gallbladder or kidney problems.'],
  [/sage tea/i, 'Sage: keep to 1 or 2 cups a day, and avoid it in pregnancy or with epilepsy.'],
];

export const getCautions = (text = '') => RULES.filter(([re]) => re.test(text)).map(([, warning]) => warning);
