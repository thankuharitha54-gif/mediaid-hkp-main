import type { Lang } from "@/lib/i18n";

export type Localized = Record<Lang, string>;
export type Level = "critical" | "high" | "moderate";

export interface EmergencyGuide {
  slug: string;
  emoji: string;
  level: Level;
  name: Localized;
  summary: Localized;
  symptoms: string[];
  do: string[];
  dont: string[];
  steps: string[];
  danger: string[];
  recovery: string[];
}

export interface Disease {
  slug: string;
  emoji: string;
  name: Localized;
  summary: Localized;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  diet: string[];
}

export interface MythFact {
  topic: Localized;
  myth: Localized;
  fact: Localized;
}

export const EMERGENCIES: EmergencyGuide[] = [
  {
    slug: "snake-bite",
    emoji: "🐍",
    level: "critical",
    name: { en: "Snake Bite", ml: "പാമ്പുകടി", hi: "सांप का काटना" },
    summary: {
      en: "Treat every snake bite as venomous until proven otherwise. Immobilise the limb and reach a hospital fast.",
      ml: "എതിരാളി തെളിയുന്നത് വരെ എല്ലാ പാമ്പുകടിയും വിഷമുള്ളതായി കണക്കാക്കുക. ചലനം കുറയ്ക്കുക, വേഗം ആശുപത്രിയിലേക്ക്.",
      hi: "जब तक साबित न हो, हर सांप के काटने को विषैला मानें। अंग को स्थिर करें और तुरंत अस्पताल पहुँचें।",
    },
    symptoms: ["Two puncture marks", "Swelling and pain at bite site", "Nausea, vomiting", "Blurred vision, drooping eyelids", "Difficulty breathing"],
    do: [
      "Move the person away from the snake and keep them calm and still.",
      "Immobilise the bitten limb like a fracture, kept below heart level.",
      "Remove rings, watches, tight clothing before swelling starts.",
      "Note the time of bite and, if safe, the snake's colour and shape.",
      "Get to a hospital with anti-venom immediately — call 108.",
    ],
    dont: [
      "Do NOT cut, suck, or apply ice to the wound.",
      "Do NOT use a tight tourniquet — it can cause tissue damage.",
      "Do NOT give alcohol, coffee, or aspirin.",
      "Do NOT try to catch or kill the snake.",
    ],
    steps: [
      "Reassure the person and stop them from walking or running.",
      "Lay them on their side in the recovery position if drowsy.",
      "Loosely splint the bitten limb and immobilise it.",
      "Cover the bite with a clean, dry dressing.",
      "Transport by vehicle — do not let them walk.",
      "At the hospital, request anti-snake venom (ASV).",
    ],
    danger: ["Difficulty breathing or swallowing", "Bleeding from gums or urine", "Unconsciousness", "Rapidly spreading swelling"],
    recovery: ["Rest for several days after ASV treatment", "Keep the wound clean and dry", "Follow-up for tetanus shot", "Watch for delayed allergic reaction to ASV"],
  },
  {
    slug: "dog-bite",
    emoji: "🐕",
    level: "high",
    name: { en: "Dog Bite", ml: "നായ കടി", hi: "कुत्ते का काटना" },
    summary: {
      en: "Wash the wound with soap and running water for 15 minutes and start rabies post-exposure vaccination the same day.",
      ml: "മുറിവ് സോപ്പും ഒഴുകുന്ന വെള്ളവും കൊണ്ട് 15 മിനിറ്റ് കഴുകുക, അതേ ദിവസം റാബീസ് വാക്‌സിൻ ആരംഭിക്കുക.",
      hi: "घाव को साबुन और बहते पानी से 15 मिनट धोएँ और उसी दिन रेबीज़ टीकाकरण शुरू करें।",
    },
    symptoms: ["Bleeding puncture wounds", "Redness and swelling", "Pain around the bite", "Possible fever later"],
    do: [
      "Wash the wound with soap and running water for 15 minutes.",
      "Apply an antiseptic like povidone-iodine.",
      "Cover with a clean dressing.",
      "Go to a hospital for rabies vaccination the same day.",
      "Identify and observe the dog for 10 days if possible.",
    ],
    dont: [
      "Do NOT apply chili, turmeric, coffee or oil to the wound.",
      "Do NOT stitch the wound in the first hours unless a doctor decides.",
      "Do NOT ignore small bites — rabies is 100% fatal once symptoms start.",
    ],
    steps: [
      "Rinse under running water and lather with soap for 15 minutes.",
      "Pat dry and apply antiseptic solution.",
      "Cover loosely with sterile gauze.",
      "Go to the nearest hospital or ARV (anti-rabies vaccine) centre.",
      "Complete all 4-5 vaccine doses on schedule.",
    ],
    danger: ["Deep wounds on face, hands or neck", "Bleeding that won't stop", "Signs of infection: pus, spreading redness", "Any bite from an unvaccinated or stray animal"],
    recovery: ["Keep the wound clean daily", "Complete the full vaccine schedule", "Tetanus booster if due", "Watch for infection for two weeks"],
  },
  {
    slug: "burns",
    emoji: "🔥",
    level: "high",
    name: { en: "Burns", ml: "പൊള്ളൽ", hi: "जलना" },
    summary: {
      en: "Cool the burn under running water for 20 minutes. Never use ice, toothpaste or oil.",
      ml: "പൊള്ളൽ ഒഴുകുന്ന വെള്ളത്തിൽ 20 മിനിറ്റ് തണുപ്പിക്കുക. ഐസ്, ടൂത്ത്‌പേസ്റ്റ്, എണ്ണ ഒരിക്കലും ഉപയോഗിക്കരുത്.",
      hi: "जले हुए हिस्से को 20 मिनट बहते पानी में ठंडा करें। बर्फ, टूथपेस्ट या तेल कभी न लगाएँ।",
    },
    symptoms: ["Redness (1st degree)", "Blisters (2nd degree)", "White or charred skin (3rd degree)", "Severe pain, or no pain in deep burns"],
    do: [
      "Remove the person from the heat source safely.",
      "Cool the burn with cool running water for 20 minutes.",
      "Remove jewellery and loose clothing before swelling.",
      "Cover with cling film or clean non-fluffy cloth.",
      "Give paracetamol for pain if needed.",
    ],
    dont: [
      "Do NOT apply ice — it worsens tissue damage.",
      "Do NOT apply toothpaste, oil, butter or turmeric.",
      "Do NOT burst blisters.",
      "Do NOT peel stuck clothing off the wound.",
    ],
    steps: [
      "Stop the burning — remove from source, put out flames.",
      "Cool under running water for a full 20 minutes.",
      "Remove tight items from the area.",
      "Cover with cling film lengthwise (not wrapped tight).",
      "Seek medical care for burns larger than a palm, on face, hands, joints, or genitals.",
    ],
    danger: ["Burns on face, hands, feet or genitals", "Burns larger than the person's palm", "Electrical or chemical burns", "Difficulty breathing"],
    recovery: ["Keep dressing clean and dry", "Drink plenty of fluids", "Follow up for scar and infection care", "Protect healed skin from sun"],
  },
  {
    slug: "heart-attack",
    emoji: "❤️",
    level: "critical",
    name: { en: "Heart Attack", ml: "ഹൃദയാഘാതം", hi: "दिल का दौरा" },
    summary: {
      en: "Sit the person down, call 108, chew one aspirin (300 mg) if not allergic, and be ready to start CPR.",
      ml: "വ്യക്തിയെ ഇരുത്തുക, 108 വിളിക്കുക, അലർജിയില്ലെങ്കിൽ ഒരു ആസ്പിരിൻ (300 mg) ചവയ്ക്കാൻ കൊടുക്കുക, CPR-ന് തയ്യാറാവുക.",
      hi: "व्यक्ति को बैठाएँ, 108 पर कॉल करें, यदि एलर्जी नहीं है तो एक एस्पिरिन (300 mg) चबाने को दें, CPR के लिए तैयार रहें।",
    },
    symptoms: ["Crushing chest pain or pressure", "Pain to left arm, jaw or back", "Cold sweat and nausea", "Shortness of breath", "Anxiety, sense of doom"],
    do: [
      "Call 108 immediately.",
      "Sit the person down leaning against a wall, knees bent.",
      "Loosen tight clothing.",
      "Give one 300 mg aspirin to chew slowly if not allergic.",
      "Stay with them and be ready to start CPR if they collapse.",
    ],
    dont: [
      "Do NOT let them walk or drive.",
      "Do NOT give food or water.",
      "Do NOT delay calling for help to 'wait and see'.",
    ],
    steps: [
      "Call 108 and say 'suspected heart attack'.",
      "Sit and calm the person; keep them still.",
      "Aspirin 300 mg chewed if available and no allergy.",
      "Monitor breathing and consciousness.",
      "If unresponsive and not breathing normally, start CPR: 30 compressions, 2 breaths.",
    ],
    danger: ["Unconsciousness", "No breathing", "Bluish lips or fingertips", "Pulse becoming very weak or fast"],
    recovery: ["Hospital admission for at least 24-48 hours", "Cardiac rehabilitation programme", "Long-term medication adherence", "Lifestyle changes: diet, exercise, no smoking"],
  },
  {
    slug: "stroke",
    emoji: "🧠",
    level: "critical",
    name: { en: "Stroke", ml: "സ്ട്രോക്ക്", hi: "स्ट्रोक" },
    summary: {
      en: "Use FAST: Face drooping, Arm weakness, Speech difficulty, Time to call 108. Every minute matters.",
      ml: "FAST ഉപയോഗിക്കുക: മുഖം കോടൽ, കൈ ദുർബലം, സംസാരം ബുദ്ധിമുട്ട്, ഉടൻ 108 വിളിക്കുക.",
      hi: "FAST याद रखें: चेहरा टेढ़ा, बाजू कमज़ोर, बोलने में परेशानी, तुरंत 108 पर कॉल करें।",
    },
    symptoms: ["Sudden face drooping on one side", "Arm or leg weakness on one side", "Slurred or confused speech", "Sudden severe headache", "Loss of balance or vision"],
    do: [
      "Note the exact time symptoms started.",
      "Call 108 immediately.",
      "Lay the person on their side with head slightly raised.",
      "Loosen tight clothing.",
      "Stay with them until help arrives.",
    ],
    dont: [
      "Do NOT give food, water or medication.",
      "Do NOT let them 'sleep it off'.",
      "Do NOT drive them yourself if an ambulance is available.",
    ],
    steps: [
      "Do the FAST test — Face, Arm, Speech.",
      "Note the time of onset — critical for treatment.",
      "Call 108 and describe the symptoms.",
      "Keep them lying on their side, head raised.",
      "Reassure them and monitor breathing.",
    ],
    danger: ["Loss of consciousness", "Vomiting", "Seizures", "Breathing difficulty"],
    recovery: ["Hospital stroke unit care", "Physiotherapy and speech therapy", "Blood pressure and diabetes control", "Blood thinners as prescribed"],
  },
  {
    slug: "cpr",
    emoji: "🫀",
    level: "critical",
    name: { en: "CPR", ml: "സിപിആർ", hi: "सीपीआर" },
    summary: {
      en: "If the person is unresponsive and not breathing normally, push hard and fast on the centre of the chest — 100–120 per minute.",
      ml: "ബോധരഹിതനും സാധാരണ ശ്വാസം എടുക്കുന്നില്ലെങ്കിലും, നെഞ്ചിന്റെ മധ്യത്തിൽ ശക്തിയായി വേഗം അമർത്തുക — മിനിറ്റിൽ 100–120.",
      hi: "यदि व्यक्ति बेहोश है और सामान्य साँस नहीं ले रहा, तो छाती के बीच में तेज़ और ज़ोर से दबाएँ — प्रति मिनट 100–120।",
    },
    symptoms: ["Unresponsive to shouting or shaking", "Not breathing or only gasping", "No pulse felt"],
    do: [
      "Check the scene is safe and check response.",
      "Call 108 or ask someone to call.",
      "Kneel beside the person on a firm surface.",
      "Start chest compressions immediately.",
      "If trained, give 2 rescue breaths after every 30 compressions.",
    ],
    dont: [
      "Do NOT delay compressions to check pulse for more than 10 seconds.",
      "Do NOT push too shallow — depth should be about 5–6 cm.",
      "Do NOT stop unless the person breathes or help arrives.",
    ],
    steps: [
      "Place heel of one hand on centre of chest, other hand on top.",
      "Keep arms straight, shoulders over hands.",
      "Push down 5–6 cm at 100–120 per minute.",
      "Allow chest to fully rise between compressions.",
      "Continue until help arrives or the person moves and breathes.",
    ],
    danger: ["No response at all", "Bluish colour of face and lips", "Pupils fixed and dilated"],
    recovery: ["Handover to paramedics", "Immediate hospital care for cause", "Post-cardiac-arrest ICU monitoring"],
  },
  {
    slug: "choking",
    emoji: "🫁",
    level: "critical",
    name: { en: "Choking", ml: "ശ്വാസതടസ്സം", hi: "गला घुटना" },
    summary: {
      en: "Encourage coughing. If they can't breathe, give 5 back blows and 5 abdominal thrusts (Heimlich).",
      ml: "ചുമയ്ക്കാൻ പ്രോത്സാഹിപ്പിക്കുക. ശ്വാസം എടുക്കാൻ പറ്റുന്നില്ലെങ്കിൽ 5 പുറംതട്ടലും 5 വയർ ഞെരുക്കലും നൽകുക.",
      hi: "खाँसने के लिए प्रोत्साहित करें। यदि साँस नहीं आ रही, तो 5 पीठ पर थपकी और 5 पेट के ज़ोरदार दबाव (हेमलिच) दें।",
    },
    symptoms: ["Sudden inability to speak or cough", "Hands clutching the throat", "Wheezing or high-pitched sounds", "Bluish lips or face"],
    do: [
      "Ask 'Are you choking?' and encourage coughing.",
      "Lean the person forward and give 5 sharp back blows between shoulder blades.",
      "If still blocked, give 5 abdominal thrusts (Heimlich manoeuvre).",
      "Alternate 5 back blows and 5 abdominal thrusts.",
      "Call 108 if the object doesn't come out quickly.",
    ],
    dont: [
      "Do NOT put your fingers blindly into the mouth.",
      "Do NOT give water while they are still choking.",
      "Do NOT do abdominal thrusts on infants under 1 year — use back blows and chest thrusts instead.",
    ],
    steps: [
      "Confirm choking and encourage cough.",
      "5 back blows, heel of hand between shoulder blades.",
      "5 abdominal thrusts: stand behind, fist above navel, sharp inward and upward pull.",
      "Repeat until object clears or person becomes unresponsive.",
      "If unresponsive, start CPR and call 108.",
    ],
    danger: ["Loss of consciousness", "Skin turning blue", "Total silence — cannot cough or speak"],
    recovery: ["Get checked by a doctor after severe choking", "Watch for chest pain or breathing issues over next 24 h"],
  },
  {
    slug: "bleeding",
    emoji: "🩸",
    level: "high",
    name: { en: "Severe Bleeding", ml: "കടുത്ത രക്തസ്രാവം", hi: "गंभीर रक्तस्राव" },
    summary: {
      en: "Press hard on the wound with a clean cloth, raise the injured part above heart level, and call for help.",
      ml: "വൃത്തിയുള്ള തുണി കൊണ്ട് മുറിവിൽ ശക്തിയായി അമർത്തുക, മുറിവേറ്റ ഭാഗം ഹൃദയത്തിന് മുകളിൽ ഉയർത്തുക, സഹായത്തിന് വിളിക്കുക.",
      hi: "साफ कपड़े से घाव पर ज़ोर से दबाएँ, घायल हिस्से को दिल से ऊँचा उठाएँ और मदद बुलाएँ।",
    },
    symptoms: ["Blood soaking through clothing", "Spurting or steady flow of blood", "Weakness, dizziness, pale skin", "Fast, weak pulse"],
    do: [
      "Wear gloves if available.",
      "Apply firm direct pressure on the wound with a clean pad.",
      "Raise the injured part above the level of the heart.",
      "Keep pressure until bleeding stops or help arrives.",
      "Call 108 for heavy bleeding.",
    ],
    dont: [
      "Do NOT remove an object stuck in the wound — press around it.",
      "Do NOT keep peeking under the dressing.",
      "Do NOT use a tourniquet unless bleeding is life-threatening and you are trained.",
    ],
    steps: [
      "Sit or lie the person down to reduce blood flow.",
      "Expose the wound and apply direct pressure with a clean pad.",
      "Elevate the injured limb above the heart.",
      "Add more pads on top if soaked — do not remove the first one.",
      "Bandage firmly and treat for shock (keep warm) while awaiting help.",
    ],
    danger: ["Bleeding that will not stop after 10 minutes of pressure", "Signs of shock: pale, cold, sweaty, confused", "Blood loss more than one cup"],
    recovery: ["Rest and hydrate", "Watch dressing for fresh bleeding", "Tetanus booster if wound is dirty", "Iron-rich diet for a few weeks"],
  },
];

export const DISEASES: Disease[] = [
  {
    slug: "dengue",
    emoji: "🦟",
    name: { en: "Dengue", ml: "ഡെങ്കിപ്പനി", hi: "डेंगू" },
    summary: {
      en: "A mosquito-borne viral fever with high fever, severe body ache and low platelet count.",
      ml: "കൊതുകുകൾ പരത്തുന്ന വൈറൽ പനി — ഉയർന്ന പനി, ശരീരവേദന, പ്ലേറ്റ്‌ലെറ്റ് കുറവ്.",
      hi: "मच्छर से फैलने वाला वायरल बुखार — तेज़ बुखार, बदन दर्द और प्लेटलेट्स कम होना।",
    },
    symptoms: ["High fever (up to 40°C)", "Severe headache and eye pain", "Muscle and joint pain ('breakbone')", "Skin rash after 3–4 days", "Nausea and vomiting"],
    causes: ["Dengue virus (DENV 1–4)", "Spread by Aedes aegypti mosquito", "Bites mostly during daytime"],
    treatment: ["Plenty of fluids and rest", "Paracetamol for fever — NEVER aspirin or ibuprofen", "Hospitalisation if platelets drop or warning signs appear", "IV fluids for severe cases"],
    prevention: ["Empty stagnant water weekly", "Use mosquito repellent and nets", "Wear long sleeves in outbreak areas", "Community fogging drives"],
    diet: ["Papaya leaf juice (traditional supportive care)", "Coconut water and ORS", "Soft fruits like pomegranate", "Avoid oily, spicy food"],
  },
  {
    slug: "malaria",
    emoji: "🌡️",
    name: { en: "Malaria", ml: "മലേറിയ", hi: "मलेरिया" },
    summary: {
      en: "A mosquito-borne parasitic disease causing cycles of chills, fever and sweating.",
      ml: "കൊതുകുകൾ പരത്തുന്ന പരാദ രോഗം — തണുപ്പ്, പനി, വിയർപ്പ് ചാക്രികമായി വരും.",
      hi: "मच्छर से फैलने वाली परजीवी बीमारी — ठंड लगना, बुखार और पसीना बारी-बारी से आते हैं।",
    },
    symptoms: ["Shivering chills followed by high fever", "Sweating episodes every 48–72 h", "Headache and body ache", "Nausea, vomiting", "Yellow eyes in severe cases"],
    causes: ["Plasmodium parasite", "Spread by Anopheles mosquito (bites at night)", "More common in monsoon and post-monsoon"],
    treatment: ["Blood test to confirm and identify species", "Antimalarial drugs like ACT or chloroquine", "Complete the full course even if you feel better", "Hospitalisation for severe/cerebral malaria"],
    prevention: ["Sleep under insecticide-treated bed nets", "Use mosquito repellents at night", "Prophylactic drugs when travelling to high-risk areas", "Drain stagnant water"],
    diet: ["High-protein foods for recovery", "Iron-rich vegetables and fruits", "Coconut water, ORS", "Avoid oily and heavy meals during fever"],
  },
  {
    slug: "diabetes",
    emoji: "💉",
    name: { en: "Diabetes", ml: "പ്രമേഹം", hi: "मधुमेह" },
    summary: {
      en: "A chronic condition where blood sugar stays too high, damaging eyes, kidneys, nerves and heart over time.",
      ml: "രക്തത്തിലെ പഞ്ചസാര ദീർഘകാലം ഉയർന്നു നിൽക്കുന്ന അവസ്ഥ — കണ്ണ്, വൃക്ക, നാഡികൾ, ഹൃദയത്തിന് ദോഷം.",
      hi: "एक दीर्घकालिक स्थिति जहाँ रक्त शर्करा अधिक रहती है — आँखें, गुर्दे, नसें और हृदय प्रभावित होते हैं।",
    },
    symptoms: ["Frequent urination", "Excessive thirst and hunger", "Unexplained weight loss", "Slow-healing wounds", "Blurred vision, tingling in feet"],
    causes: ["Type 1: autoimmune destruction of insulin cells", "Type 2: insulin resistance from lifestyle and genetics", "Gestational diabetes during pregnancy"],
    treatment: ["Regular blood glucose monitoring", "Metformin and other oral drugs (Type 2)", "Insulin injections (Type 1 and severe Type 2)", "Annual eye, kidney and foot check-ups"],
    prevention: ["Maintain healthy weight and waist circumference", "150 minutes of brisk activity per week", "Reduce refined sugar and processed carbs", "Screen every 3 years after age 40"],
    diet: ["Whole grains, millets, brown rice", "Green leafy vegetables and legumes", "Nuts and seeds in moderation", "Avoid sugary drinks, sweets, deep-fried food"],
  },
  {
    slug: "hypertension",
    emoji: "🩺",
    name: { en: "Hypertension", ml: "രക്തസമ്മർദം", hi: "उच्च रक्तचाप" },
    summary: {
      en: "Persistently high blood pressure (>140/90) that quietly damages the heart, brain and kidneys.",
      ml: "സ്ഥിരമായി ഉയർന്ന രക്തസമ്മർദ്ദം (>140/90) — ഹൃദയം, മസ്തിഷ്‌കം, വൃക്ക എന്നിവയ്ക്ക് ദോഷം.",
      hi: "लगातार उच्च रक्तचाप (>140/90) जो चुपचाप हृदय, मस्तिष्क और गुर्दों को नुकसान पहुँचाता है।",
    },
    symptoms: ["Often no symptoms ('silent killer')", "Headache in the morning", "Dizziness", "Nosebleeds", "Chest discomfort in severe cases"],
    causes: ["Family history", "Excess salt and processed food", "Obesity, physical inactivity", "Chronic stress, alcohol, smoking", "Kidney disease"],
    treatment: ["Lifestyle changes as the first step", "ACE inhibitors, ARBs, calcium channel blockers, diuretics", "Regular BP monitoring at home", "Never stop medication without consulting a doctor"],
    prevention: ["Limit salt to less than 5 g per day", "30 minutes of exercise most days", "Stop smoking, limit alcohol", "Sleep 7–8 hours nightly", "Manage stress with breathing or yoga"],
    diet: ["DASH-style diet: fruits, vegetables, low-fat dairy", "Whole grains and legumes", "Potassium-rich foods like banana, spinach", "Avoid pickles, papads, packaged snacks"],
  },
  {
    slug: "asthma",
    emoji: "🌬️",
    name: { en: "Asthma", ml: "ആസ്ത്മ", hi: "अस्थमा" },
    summary: {
      en: "A long-term airway condition causing wheezing, breathlessness and coughing, controllable with inhalers.",
      ml: "ശ്വാസനാളങ്ങളുടെ ദീർഘകാല അവസ്ഥ — ചൂളംവിളി, ശ്വാസതടസ്സം, ചുമ. ഇൻഹേലർ ഉപയോഗിച്ച് നിയന്ത്രിക്കാം.",
      hi: "श्वसन नलियों की दीर्घकालिक स्थिति — सीटी जैसी आवाज़, साँस फूलना और खाँसी। इनहेलर से नियंत्रित होती है।",
    },
    symptoms: ["Wheezing (whistling breath)", "Shortness of breath", "Chest tightness", "Persistent cough, worse at night", "Trigger by dust, pollen, cold air"],
    causes: ["Genetic predisposition", "Allergens: dust mites, pollen, pet dander", "Air pollution and smoke", "Cold air, exercise", "Respiratory infections"],
    treatment: ["Reliever inhalers (salbutamol) for attacks", "Preventer inhalers (steroids) daily", "Proper inhaler technique with spacer", "Emergency care for severe attacks (blue lips, cannot speak in sentences)"],
    prevention: ["Identify and avoid your triggers", "Keep house dust-free, wash bedding weekly", "Get flu vaccine yearly", "Do not smoke, avoid second-hand smoke"],
    diet: ["Vitamin D-rich foods: fish, eggs, sunlight", "Fruits and vegetables high in antioxidants", "Omega-3 from flax and fish", "Avoid sulphite-preserved and very cold foods if triggering"],
  },
  {
    slug: "tuberculosis",
    emoji: "🫁",
    name: { en: "Tuberculosis", ml: "ക്ഷയരോഗം", hi: "तपेदिक (टीबी)" },
    summary: {
      en: "A curable bacterial infection mainly of the lungs, spread by coughing and needing 6 months of medication.",
      ml: "പ്രധാനമായും ശ്വാസകോശത്തെ ബാധിക്കുന്ന ബാക്ടീരിയൽ അണുബാധ — 6 മാസത്തെ ചികിത്സയാൽ ഭേദമാകും.",
      hi: "मुख्यतः फेफड़ों का जीवाणु संक्रमण — खाँसी से फैलता है और 6 महीने की दवा से ठीक होता है।",
    },
    symptoms: ["Cough for more than 2 weeks", "Blood in sputum", "Evening low-grade fever with sweats", "Weight loss and loss of appetite", "Chest pain"],
    causes: ["Mycobacterium tuberculosis", "Spread by inhaling droplets from a cough or sneeze", "Higher risk with HIV, diabetes, malnutrition, crowded living"],
    treatment: ["Sputum test and chest X-ray for diagnosis", "Directly Observed Treatment (DOTS) for 6 months", "Complete every dose — stopping causes drug resistance", "Contact tracing for household members"],
    prevention: ["BCG vaccine in infancy", "Cover mouth when coughing, ventilate rooms", "Screen close contacts of TB patients", "Good nutrition and diabetes control"],
    diet: ["High-protein diet: eggs, dals, milk, chicken", "Iron and vitamin-rich vegetables", "Small frequent meals if appetite is low", "Avoid alcohol and tobacco strictly"],
  },
];

export const MYTHS: MythFact[] = [
  {
    topic: { en: "Snake bite", ml: "പാമ്പുകടി", hi: "सांप का काटना" },
    myth: { en: "Cut and suck out the venom from the wound.", ml: "മുറിവ് കീറി വിഷം വലിച്ചെടുക്കണം.", hi: "घाव काटकर ज़हर चूस लेना चाहिए।" },
    fact: { en: "Cutting and sucking cause more damage. Immobilise the limb and rush to a hospital with anti-venom.", ml: "കീറലും വലിക്കലും കൂടുതൽ ദോഷം ചെയ്യും. കൈകാൽ ചലനമില്ലാതെ വച്ച് ആശുപത്രിയിലേക്ക്.", hi: "काटना और चूसना अधिक हानि करता है। अंग को स्थिर रखें और अस्पताल जाएँ।" },
  },
  {
    topic: { en: "Burns", ml: "പൊള്ളൽ", hi: "जलना" },
    myth: { en: "Apply toothpaste or butter to burns.", ml: "പൊള്ളലിന് ടൂത്ത്‌പേസ്റ്റോ വെണ്ണയോ പുരട്ടണം.", hi: "जले पर टूथपेस्ट या मक्खन लगाएँ।" },
    fact: { en: "They trap heat and infection. Only cool running water for 20 minutes helps.", ml: "അവ ചൂടും അണുബാധയും കൂട്ടും. 20 മിനിറ്റ് തണുത്ത ഒഴുകുന്ന വെള്ളം മാത്രമേ സഹായിക്കൂ.", hi: "ये गर्मी और संक्रमण फँसाते हैं। केवल 20 मिनट बहते ठंडे पानी से ही राहत मिलती है।" },
  },
  {
    topic: { en: "Rabies", ml: "റാബീസ്", hi: "रेबीज़" },
    myth: { en: "Only mad-looking dogs cause rabies.", ml: "ഭ്രാന്ത് ലക്ഷണം കാണിക്കുന്ന നായകൾ മാത്രമേ റാബീസ് പരത്തൂ.", hi: "केवल पागल दिखने वाले कुत्तों से रेबीज़ होता है।" },
    fact: { en: "Any unvaccinated dog, cat or monkey can carry rabies. Always start vaccination after a bite.", ml: "വാക്‌സിനെടുക്കാത്ത ഏതു നായ്ക്കും റാബീസ് വരാം. കടിക്ക് ശേഷം എപ്പോഴും വാക്‌സിൻ എടുക്കുക.", hi: "कोई भी बिना टीके वाला कुत्ता या बंदर रेबीज़ फैला सकता है। हर काटने पर टीका ज़रूर लगवाएँ।" },
  },
  {
    topic: { en: "Heart attack", ml: "ഹൃദയാഘാതം", hi: "दिल का दौरा" },
    myth: { en: "Heart attacks always cause sudden dramatic chest pain.", ml: "ഹൃദയാഘാതം എപ്പോഴും പെട്ടെന്നുള്ള കടുത്ത നെഞ്ചുവേദന ഉണ്ടാക്കും.", hi: "दिल का दौरा हमेशा अचानक तेज़ छाती दर्द से आता है।" },
    fact: { en: "Many attacks start slowly with mild discomfort, jaw or back pain, especially in women and diabetics.", ml: "പലതും സാവധാനം, ചെറിയ അസ്വസ്ഥത, താടി അല്ലെങ്കിൽ പുറംവേദനയായി തുടങ്ങാം — സ്ത്രീകൾക്കും പ്രമേഹികൾക്കും വിശേഷിച്ചും.", hi: "कई दौरे धीरे-धीरे हल्की तकलीफ, जबड़े या पीठ दर्द से शुरू होते हैं — महिलाओं व मधुमेह रोगियों में विशेषतः।" },
  },
];

export const DAILY_TIP: Localized = {
  en: "Drink 8 glasses of water today and take a 10-minute walk after every meal — your heart will thank you.",
  ml: "ഇന്ന് 8 ഗ്ലാസ് വെള്ളം കുടിക്കുക, ഓരോ ഭക്ഷണത്തിന് ശേഷം 10 മിനിറ്റ് നടക്കുക — നിങ്ങളുടെ ഹൃദയം നന്ദി പറയും.",
  hi: "आज 8 गिलास पानी पिएँ और हर भोजन के बाद 10 मिनट टहलें — आपका दिल शुक्रिया कहेगा।",
};

export function findEmergency(slug: string) {
  return EMERGENCIES.find((e) => e.slug === slug);
}
export function findDisease(slug: string) {
  return DISEASES.find((d) => d.slug === slug);
}