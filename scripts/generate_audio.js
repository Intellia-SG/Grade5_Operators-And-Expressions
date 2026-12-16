/* =========================================================================
   OFFLINE AUDIO GENERATOR (ElevenLabs Alice Pipeline)
   Generates static .mp3 assets into public/assets/audio/ and writes src/audioMap.js
   Reads ELEVENLABS_API_KEY / ELEVENLABS_VOICE_ID from .env.local or process.env
   ========================================================================= */
import fs from 'fs';
import path from 'path';
import dns from 'dns';
import { fileURLToPath } from 'url';

dns.setDefaultResultOrder('ipv4first');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const envPath = path.join(rootDir, '.env.local');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const k = trimmed.slice(0, eqIdx).trim();
      const v = trimmed.slice(eqIdx + 1).trim();
      process.env[k] = v;
    }
  }
}

const API_KEY = process.env.ELEVENLABS_API_KEY || process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || process.env.VITE_ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

if (!API_KEY) {
  console.error('❌ Missing ELEVENLABS_API_KEY in .env.local or environment.');
  process.exit(1);
}

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

const phrases = [
  // Wonder
  {
    key: "wonder_mystery",
    text: "Byte has arrived at a magical number kingdom, where the kingdom's Magic Calculator has stopped working! Byte has a mystery! What will the calculator show for 5 plus 3 times 2: 16 or 11?",
    style: "question"
  },
  {
    key: "wonder_discovery",
    text: "Awesome! First, Python multiplies 3 times 2 to get 6, then adds 5 plus 6 to get 11! Python follows a special order when solving expressions. Here, times and plus are operators, 5, 3, and 2 are operands, and the full calculation is an expression! Now let's explore the story!",
    style: "celebration"
  },
  // Story (Carnival Intro + 8 Scenes)
  {
    key: "story_intro",
    text: "Hello, Explorer! Welcome to the Coding Carnival! Today, something unusual has happened. All the robots in the carnival have stopped working. The robot chef cannot prepare food, the ticket machine cannot calculate prices, and the game robot cannot check scores. Byte discovers that the robots have forgotten how to understand mathematical instructions in Python! Can you help Byte repair the carnival using Python operators and expressions?",
    style: "question"
  },
  {
    key: "story_1",
    text: "Byte discovers that robots need instructions to perform tasks. Python is a programming language that helps humans communicate instructions to computers. When we write print Hello Explorer, Python follows the exact instruction we give it!",
    style: "statement"
  },
  {
    key: "story_2",
    text: "Magical operator symbols float around Byte! In 5 plus 3, 5 is the first operand, plus is the operator, 3 is the second operand, and 8 is the result. Operators are special symbols or keywords that perform operations on values!",
    style: "emphasis"
  },
  {
    key: "story_3",
    text: "Welcome to the Arithmetic Food Factory! The robot chef uses plus to add burgers, minus to remove snacks, star to multiply trays, slash to divide pizzas, double slash for floor division, percent for leftovers, and double star for exponents!",
    style: "celebration"
  },
  {
    key: "story_4",
    text: "Next is the Expression Builder Machine! An expression combines values, variables, and operators to produce a result. In 10 plus 5 times 2, Python evaluates 5 times 2 to get 10, then adds 10 to produce 20!",
    style: "statement"
  },
  {
    key: "story_5",
    text: "At the True or False Security Gate, two robot guards compare two values! Comparison operators like equal to, not equal to, greater than, and less than always return either True or False!",
    style: "emphasis"
  },
  {
    key: "story_6",
    text: "Now meet the Logical Decision Robot! And needs BOTH conditions to be True, or needs AT LEAST ONE condition to be True, and not reverses a True or False result!",
    style: "statement"
  },
  {
    key: "story_7",
    text: "Inside the Variable Upgrade Workshop, assignment operators update scores! If score starts at 10, score plus equals 5 changes it to 15. You can also use minus equals, star equals, and slash equals!",
    style: "emphasis"
  },
  {
    key: "story_8",
    text: "Fantastic work, Explorer! You helped Byte repair every machine in the Coding Carnival. Now you understand how Python uses operators and expressions to perform amazing tasks. But can you use these symbols yourself? Let's enter the Simulation Lab!",
    style: "celebration"
  },
  // Simulate (Phase Intro + 5 Stations + 15 Concise Activity Instructions + Complete)
  {
    key: "sim_phase_intro",
    text: "Welcome to Byte's Python Mission Control! Complete all five interactive stations to unlock the practice worlds!",
    style: "encouragement"
  },
  {
    key: "sim_st_1",
    text: "Station A, Arithmetic Machine. Combine numbers and math operators inside the machine.",
    style: "statement"
  },
  {
    key: "sim_st_2",
    text: "Station B, Comparison Gate. Compare numbers to open or close the security gate.",
    style: "statement"
  },
  {
    key: "sim_st_3",
    text: "Station C, Logic Robot Control. Flip switches to control Byte's robot in real time.",
    style: "statement"
  },
  {
    key: "sim_st_4",
    text: "Station D, Variable and Assignment Lab. Watch how variables change step by step.",
    style: "statement"
  },
  {
    key: "sim_st_5",
    text: "Station E, Expression and Precedence Lab. Explore Python calculation order and brackets.",
    style: "statement"
  },
  { key: "sim_1_1", text: "Move the multiplication block into the empty space so 6 and 4 make 24.", style: "question" },
  { key: "sim_1_2", text: "Drag number blocks and operators into the builder to make 15.", style: "question" },
  { key: "sim_1_3", text: "Test all seven operators with the calculator, then make remainder 2 using percent.", style: "question" },
  { key: "sim_2_1", text: "Adjust the numbers and pick an operator to make a True comparison that opens the gate.", style: "question" },
  { key: "sim_2_2", text: "Test not equal, greater or equal, and less or equal. Make 7 greater or equal 7 return True.", style: "question" },
  { key: "sim_2_3", text: "Predict whether each comparison returns True or False before testing the gate.", style: "question" },
  { key: "sim_3_1", text: "Flip both Switch A and Switch B ON so the and gate powers the robot.", style: "question" },
  { key: "sim_3_2", text: "With the or gate, keep one switch ON and the other OFF to turn the robot ON.", style: "question" },
  { key: "sim_3_3", text: "Set Switch A to False so the not inverter outputs True.", style: "question" },
  { key: "sim_4_1", text: "Assign 25 to the score variable and watch the animated counter fill.", style: "question" },
  { key: "sim_4_2", text: "Use plus equals 5 and minus equals 3 starting from 10 to reach score 12.", style: "question" },
  { key: "sim_4_3", text: "Experiment with times equals and divide equals starting from 8 to reach 12.", style: "question" },
  { key: "sim_5_1", text: "Drag blocks to build a multi-operator expression that equals 14.", style: "question" },
  { key: "sim_5_2", text: "Run both expressions side by side, then pick which one gives 16.", style: "question" },
  { key: "sim_5_3", text: "Arrange the calculation steps in order to solve bracket 6 plus 2 times 3 minus 4.", style: "question" },
  {
    key: "sim_complete",
    text: "Amazing work! You successfully operated the machines, solved expressions, checked logical conditions and executed Python code. You are becoming a real Python programmer!",
    style: "celebration"
  },
  // Practice (Intro + 10 World Intros + All Done)
  {
    key: "practice_intro",
    text: "Welcome to Byte's Python Adventure Carnival! Explore ten exciting worlds and solve ten interactive challenges in each world!",
    style: "statement"
  },
  {
    key: "practice_w1",
    text: "Welcome to Operator Island! Drag Python operators into their matching treasure categories!",
    style: "statement"
  },
  {
    key: "practice_w2",
    text: "Welcome to Expression Escape! Fill in the missing Python operators to unlock every castle door!",
    style: "statement"
  },
  {
    key: "practice_w3",
    text: "Welcome to the Arithmetic Arcade! Match each Python expression card with its exact output!",
    style: "statement"
  },
  {
    key: "practice_w4",
    text: "Welcome to the Truth Detector Lab! Sort comparisons into True or False to control the security gate!",
    style: "statement"
  },
  {
    key: "practice_w5",
    text: "Welcome to Variable Village! Update robot scores with assignment operators and predict the new values!",
    style: "statement"
  },
  {
    key: "practice_w6",
    text: "Welcome to the Logic Lab! Flip the condition switches and test and, or, and not gates!",
    style: "statement"
  },
  {
    key: "practice_w7",
    text: "Welcome to Code Runner City! Predict and run real Python code snippets inside the city terminal!",
    style: "statement"
  },
  {
    key: "practice_w8",
    text: "Welcome to Precedence Palace! Arrange operations in the exact order Python solves them!",
    style: "statement"
  },
  {
    key: "practice_w9",
    text: "Welcome to the Debugging Jungle! Find the broken operator or expression, fix it, and run the code!",
    style: "statement"
  },
  {
    key: "practice_w10",
    text: "Welcome to the Python Space Mission! Master all ten mixed coding challenges to launch Byte's rocket!",
    style: "statement"
  },
  {
    key: "practice_all_done",
    text: "You have conquered all 10 Python worlds! You matched operators, built expressions, solved logical puzzles, ran Python code and repaired broken programs. You are ready for your final achievement celebration!",
    style: "celebration"
  },
  // Reflect (Intro + Celebration)
  {
    key: "reflect_intro",
    text: "Wow, Explorer! You have completed your Python adventure. Let's see how many stars and points you collected. You have worked hard, solved coding challenges and learned how Python operators and expressions work. Let's celebrate your achievements!",
    style: "statement"
  },
  {
    key: "reflect_celebrate",
    text: "Congratulations, Explorer! You have successfully completed your Python adventure. You discovered operators, built expressions, solved puzzles and ran your own Python code. I am so proud of you. Keep exploring and keep coding!",
    style: "celebration"
  },
  // Feedback
  { key: "feedback_correct", text: "Correct! Awesome Python skills!", style: "celebration" },
  { key: "feedback_incorrect", text: "Not quite! Keep going!", style: "encouragement" }
];

function baseSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
}

function slugify(text, idx) {
  return `audio_${baseSlug(text)}_${idx}.mp3`;
}

function findExistingAudio(outDir, text, expectedFilename) {
  const expectedPath = path.join(outDir, expectedFilename);
  if (fs.existsSync(expectedPath) && fs.statSync(expectedPath).size > 500) {
    return expectedFilename;
  }
  const prefix = `audio_${baseSlug(text)}_`;
  const match = fs.readdirSync(outDir).find(f => f.startsWith(prefix) && f.endsWith('.mp3'));
  if (match && fs.statSync(path.join(outDir, match)).size > 500) {
    return match;
  }
  return null;
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function generate() {
  const outDir = path.join(rootDir, 'public', 'assets', 'audio');
  fs.mkdirSync(outDir, { recursive: true });

  const audioMap = {};
  const audioMeta = {};
  let generatedCount = 0;

  for (let i = 0; i < phrases.length; i++) {
    const item = phrases[i];
    const filename = slugify(item.text, i);
    const existing = findExistingAudio(outDir, item.text, filename);
    const voiceSettings = STYLE_SETTINGS[item.style] || STYLE_SETTINGS.statement;

    if (existing) {
      const publicPath = `/assets/audio/${existing}`;
      console.log(`⏭️  Cached [${i + 1}/${phrases.length}]: ${existing}`);
      audioMap[item.text] = publicPath;
      audioMeta[item.key] = { text: item.text, style: item.style, file: publicPath };
      continue;
    }

    const outPath = path.join(outDir, filename);
    const publicPath = `/assets/audio/${filename}`;

    console.log(`🎙️  Generating [${i + 1}/${phrases.length}] (${item.style}): ${filename}`);
    let res = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
          method: 'POST',
          headers: {
            'xi-api-key': API_KEY,
            'Content-Type': 'application/json',
            'Accept': 'audio/mpeg'
          },
          body: JSON.stringify({
            text: item.text,
            model_id: MODEL_ID,
            voice_settings: voiceSettings
          })
        });
        break;
      } catch (err) {
        if (attempt === 3) {
          throw err;
        }
        console.warn(`⚠️ Attempt ${attempt} failed for "${item.key}" (${err.message}); retrying in ${attempt * 1500}ms...`);
        await sleep(attempt * 1500);
      }
    }

    if (!res.ok) {
      const errText = await res.text();
      console.warn(`⚠️ Stopped generating at "${item.key}" (${res.status}): ${errText}`);
      break;
    }

    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(outPath, buf);
    audioMap[item.text] = publicPath;
    audioMeta[item.key] = { text: item.text, style: item.style, file: publicPath };
    generatedCount++;

    await sleep(350);
  }

  const mapContent = `/* =========================================================================
   AUTO-GENERATED AUDIO MAP — Do not edit manually; run node scripts/generate_audio.js
   ========================================================================= */
export const audioMap = ${JSON.stringify(audioMap, null, 2)};

export const AUDIO_MAP = ${JSON.stringify(audioMeta, null, 2)};
`;
  fs.writeFileSync(path.join(rootDir, 'src', 'audioMap.js'), mapContent, 'utf8');
  console.log(`✅ Mapped ${Object.keys(audioMap).length}/${phrases.length} audio assets (${generatedCount} newly generated) into src/audioMap.js`);
}

generate().catch(err => {
  console.error('❌ Audio generation failed:', err);
  process.exit(1);
});
