/* Chat response trees for the multilingual AI assistant demo */

const chatFlows = [
  {
    triggers: ['seat', 'gate', 'section', 'how do i get', 'navigate', 'directions', 'find my seat', 'where is'],
    response: {
      text: `I can see from your ticket that you're in **Section 104, Row K, Seat 22**. Here's the best route right now:\n\n🚶 **Recommended Route:**\n1. You're near **Gate A** — but it currently has a **12 min wait** ⚠️\n2. Instead, head **50m east** to **Gate F** (6 min wait)\n3. Enter Concourse West → follow signs to **Section 104**\n4. Take the ramp down to Row K\n\n⏱️ **Estimated time:** 8 minutes\n♿ This route is wheelchair accessible.`,
      mapHighlight: ['gate-f', 'sec-104'],
      type: 'navigation',
    },
  },
  {
    triggers: ['food', 'eat', 'hungry', 'shortest queue', 'food counter', 'concession'],
    response: {
      text: `Here are the food courts ranked by current wait time:\n\n| Location | Wait Time | Distance |\n|----------|-----------|----------|\n| 🟢 Food Court B | 3 min | 120m east |\n| 🟡 Food Court C | 5 min | 80m south |\n| 🔴 Food Court A | 8 min | 40m north |\n\n**Recommendation:** Head to **Food Court B** for the shortest wait. It has a full menu including halal and vegetarian options. 🍔\n\nWould you like step-by-step directions?`,
      mapHighlight: ['food-2'],
      type: 'facility',
    },
  },
  {
    triggers: ['wheelchair', 'accessible', 'disability', 'elevator', 'ramp', 'step-free', 'mobility'],
    response: {
      text: `Absolutely! Here's your **wheelchair-accessible route** to your seat:\n\n♿ **Accessible Route:**\n1. Enter via **Gate F** (ramp entrance available)\n2. Take **Elevator 2** to Concourse Level\n3. Follow the blue accessibility markers to **Section 104**\n4. Use the designated accessible seating area at Row K\n\n📍 **Nearby accessible facilities:**\n- Wheelchair Hub: 30m from Gate F\n- Accessible Restroom: Concourse West\n- Accessibility Volunteer: Gate F entrance\n\n🔔 I've flagged your route as priority. An accessibility volunteer will be notified.`,
      mapHighlight: ['gate-f', 'access-1', 'sec-104'],
      type: 'accessibility',
    },
  },
  {
    triggers: ['translate', 'language', 'spanish', 'french', 'telugu', 'japanese', 'arabic', 'announcement'],
    response: {
      text: `🌐 **Translation Service Active**\n\nHere is the latest stadium announcement translated:\n\n🇬🇧 **English:** "Attention fans — Gate E is temporarily closed. Please use Gate F or Gate D for entry."\n\n🇪🇸 **Español:** "Atención aficionados — La Puerta E está temporalmente cerrada. Por favor utilice la Puerta F o la Puerta D para ingresar."\n\n🇫🇷 **Français:** "Attention supporters — La Porte E est temporairement fermée. Veuillez utiliser la Porte F ou la Porte D."\n\n🇯🇵 **日本語:** "ファンの皆様へ — ゲートEは一時的に閉鎖されています。ゲートFまたはゲートDをご利用ください。"\n\nI can translate any text or announcement into 30+ languages. Just ask!`,
      mapHighlight: [],
      type: 'translation',
    },
  },
  {
    triggers: ['train', 'bus', 'transport', 'taxi', 'uber', 'shuttle', 'leave', 'airport', 'last train', 'parking'],
    response: {
      text: `🚆 **Transportation Options from MetLife Stadium:**\n\n| Mode | Next Departure | Wait | CO₂ |\n|------|---------------|------|------|\n| 🚆 NJ Transit Rail | 22:15 (12 min) | 3 min walk | 0.1 kg |\n| 🚌 Shuttle Bus | 22:10 (7 min) | 5 min walk | 0.4 kg |\n| 🚗 Rideshare | Available now | 8 min walk | 4.8 kg |\n| 🅿️ Parking Lot P4 | — | 10 min walk | 3.2 kg |\n\n🌿 **Green Choice:** Taking the NJ Transit rail saves **4.7 kg CO₂** vs. rideshare and gets you to Newark Airport in 25 minutes.\n\n⏰ **Recommended leave time:** 5 minutes after final whistle for the 22:15 train.\n\nWant me to set a departure reminder?`,
      mapHighlight: ['transport-1'],
      type: 'transport',
    },
  },
  {
    triggers: ['restroom', 'bathroom', 'toilet', 'washroom', 'wc'],
    response: {
      text: `🚻 **Nearest Restrooms:**\n\n| Location | Wait Time | Distance | Accessible |\n|----------|-----------|----------|------------|\n| 🟢 Restroom East | 2 min | 95m | ♿ Yes |\n| 🟡 Restroom North | 4 min | 60m | ♿ Yes |\n| 🔴 Restroom South | 6 min | 45m | ❌ No |\n\n**Recommendation:** **Restroom East** has the shortest wait, though it's a bit further. Restroom North is closer with a moderate queue.\n\nShall I navigate you there?`,
      mapHighlight: ['restroom-2'],
      type: 'facility',
    },
  },
  {
    triggers: ['medical', 'help', 'emergency', 'hurt', 'first aid', 'doctor', 'nurse', 'dizzy', 'faint'],
    response: {
      text: `🏥 **Medical Assistance**\n\nI'm connecting you with help right away.\n\n📍 **Nearest Medical Center:** West Concourse (Medical Center 1)\n- Distance: 120m from your location\n- Status: Open, no wait\n\n🚨 **If this is urgent:**\n- I've flagged your location for the nearest volunteer team\n- Team Echo (4 members) is 50m away and has been alerted\n- An accessibility-equipped escort is available\n\n📞 Stadium emergency line: **#2026** (from any phone)\n\nAre you able to walk, or do you need a wheelchair escort?`,
      mapHighlight: ['medical-1'],
      type: 'emergency',
    },
  },
  {
    triggers: ['recycle', 'waste', 'bin', 'trash', 'water', 'refill', 'sustainable', 'green', 'environment'],
    response: {
      text: `♻️ **Sustainability at the Stadium**\n\n📍 **Nearest Recycling Station:** 70m south (near Section 202)\n💧 **Water Refill Point:** 35m east (Concourse Central)\n\n🌿 **Did you know?**\n- This stadium has diverted **64% of waste** from landfill today\n- Water refill stations have saved **2,400 plastic bottles** so far\n- Fans choosing public transit have collectively saved **8.2 tonnes of CO₂**\n\nThank you for being part of a greener FIFA World Cup! 🌍`,
      mapHighlight: ['recycle-1', 'water-1'],
      type: 'sustainability',
    },
  },
];

const defaultResponse = {
  text: `I'm **StadiumAI**, your FIFA World Cup 2026 assistant! 🏟️\n\nHere's what I can help you with:\n\n- 🗺️ **Navigation** — "How do I get to my seat?"\n- 🍔 **Food & Facilities** — "Which food court has the shortest queue?"\n- ♿ **Accessibility** — "Find a wheelchair-accessible route"\n- 🌐 **Translation** — "Translate this into Spanish"\n- 🚆 **Transportation** — "When is the last train?"\n- 🚻 **Restrooms** — "Where is the nearest restroom?"\n- 🏥 **Medical** — "I need medical help"\n- ♻️ **Sustainability** — "Where can I recycle?"\n\nJust type or speak your question in any language!`,
  mapHighlight: [],
  type: 'welcome',
};

export function getResponse(userMessage) {
  const lower = userMessage.toLowerCase();
  for (const flow of chatFlows) {
    if (flow.triggers.some(t => lower.includes(t))) {
      return flow.response;
    }
  }
  return defaultResponse;
}

export const suggestedQuestions = [
  'How do I get to my seat?',
  'Which food court has the shortest queue?',
  'Is there a wheelchair-accessible route?',
  'Translate the announcement into Spanish',
  'When should I leave to catch the last train?',
  'Where is the nearest restroom?',
];

export { defaultResponse };
