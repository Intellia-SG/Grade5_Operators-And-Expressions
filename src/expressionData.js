/* =========================================================================
   EXPRESSION DATA — BYTE'S PYTHON ADVENTURE CARNIVAL
   10 Worlds × 10 Questions = 100 Distinct Non-MCQ Grade 5 Questions
   Difficulty inside each world: Q1–3 Easy | Q4–7 Medium | Q8–10 Challenge
   ========================================================================= */

export const PRACTICE_WORLDS = [
  {
    id: 0,
    name: "Operator Island",
    icon: "🏝️",
    range: "Q1–10",
    theme: "Drag & Drop Operators",
    bgAccent: "from-teal-500/20 to-cyan-500/10",
    borderAccent: "border-teal-400/50",
    introText: "Welcome to Operator Island! Drag Python operators into their matching treasure categories!"
  },
  {
    id: 1,
    name: "Expression Escape",
    icon: "🏰",
    range: "Q11–20",
    theme: "Fill Missing Code",
    bgAccent: "from-purple-500/20 to-indigo-500/10",
    borderAccent: "border-purple-400/50",
    introText: "Welcome to Expression Escape! Fill in the missing Python operators to unlock every castle door!"
  },
  {
    id: 2,
    name: "Arithmetic Arcade",
    icon: "🕹️",
    range: "Q21–30",
    theme: "Match the Pairs",
    bgAccent: "from-pink-500/20 to-rose-500/10",
    borderAccent: "border-pink-400/50",
    introText: "Welcome to the Arithmetic Arcade! Match each Python expression card with its exact output!"
  },
  {
    id: 3,
    name: "Truth Detector",
    icon: "🛡️",
    range: "Q31–40",
    theme: "True / False Gate",
    bgAccent: "from-sky-500/20 to-blue-500/10",
    borderAccent: "border-sky-400/50",
    introText: "Welcome to the Truth Detector Lab! Sort comparisons into True or False to control the security gate!"
  },
  {
    id: 4,
    name: "Variable Village",
    icon: "🏡",
    range: "Q41–50",
    theme: "Variable Updates",
    bgAccent: "from-emerald-500/20 to-green-500/10",
    borderAccent: "border-emerald-400/50",
    introText: "Welcome to Variable Village! Update robot scores with assignment operators and predict the new values!"
  },
  {
    id: 5,
    name: "Logic Lab",
    icon: "🔌",
    range: "Q51–60",
    theme: "Switch Puzzles",
    bgAccent: "from-amber-500/20 to-yellow-500/10",
    borderAccent: "border-amber-400/50",
    introText: "Welcome to the Logic Lab! Flip the condition switches and test and, or, and not gates!"
  },
  {
    id: 6,
    name: "Code Runner City",
    icon: "🌆",
    range: "Q61–70",
    theme: "Run Python Code",
    bgAccent: "from-cyan-500/20 to-sky-500/10",
    borderAccent: "border-cyan-400/50",
    introText: "Welcome to Code Runner City! Predict and run real Python code snippets inside the city terminal!"
  },
  {
    id: 7,
    name: "Precedence Palace",
    icon: "👑",
    range: "Q71–80",
    theme: "Execution Order",
    bgAccent: "from-yellow-500/20 to-amber-500/10",
    borderAccent: "border-yellow-400/50",
    introText: "Welcome to Precedence Palace! Arrange operations in the exact order Python solves them!"
  },
  {
    id: 8,
    name: "Debugging Jungle",
    icon: "🌴",
    range: "Q81–90",
    theme: "Find & Fix Errors",
    bgAccent: "from-lime-500/20 to-emerald-500/10",
    borderAccent: "border-lime-400/50",
    introText: "Welcome to the Debugging Jungle! Find the broken operator or expression, fix it, and run the code!"
  },
  {
    id: 9,
    name: "Python Space Mission",
    icon: "🚀",
    range: "Q91–100",
    theme: "Mixed Boss Challenges",
    bgAccent: "from-violet-500/25 to-fuchsia-500/15",
    borderAccent: "border-violet-400/60",
    introText: "Welcome to the Python Space Mission! Master all ten mixed coding challenges to launch Byte's rocket!"
  }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function tier(idx) {
  if (idx < 3) return 'Easy';
  if (idx < 7) return 'Medium';
  return 'Challenge';
}

/* =========================================================================
   WORLD 1: OPERATOR ISLAND (10 Drag & Drop Sorting / Placement Questions)
   ========================================================================= */
function buildWorld1() {
  const specs = [
    // Easy Q1-3
    {
      prompt: "Drag each operator into Arithmetic or Comparison!",
      buckets: ["Arithmetic", "Comparison"],
      items: [
        { id: "w1_1a", label: "+", bucket: "Arithmetic" },
        { id: "w1_1b", label: "*", bucket: "Arithmetic" },
        { id: "w1_1c", label: "==", bucket: "Comparison" },
        { id: "w1_1d", label: ">", bucket: "Comparison" }
      ],
      hint: "+ and * do math (Arithmetic). == and > compare values (Comparison).",
      explanation: "Arithmetic operators calculate numbers; comparison operators return True or False."
    },
    {
      prompt: "Sort these math symbols into Add/Subtract vs Multiply/Divide!",
      buckets: ["Add / Subtract", "Multiply / Divide"],
      items: [
        { id: "w1_2a", label: "+", bucket: "Add / Subtract" },
        { id: "w1_2b", label: "-", bucket: "Add / Subtract" },
        { id: "w1_2c", label: "*", bucket: "Multiply / Divide" },
        { id: "w1_2d", label: "/", bucket: "Multiply / Divide" }
      ],
      hint: "+ and - add or subtract; * and / multiply or divide.",
      explanation: "Python uses * for multiplication and / for division."
    },
    {
      prompt: "Sort these symbols into Logical Operators vs Arithmetic Operators!",
      buckets: ["Logical", "Arithmetic"],
      items: [
        { id: "w1_3a", label: "and", bucket: "Logical" },
        { id: "w1_3b", label: "or", bucket: "Logical" },
        { id: "w1_3c", label: "//", bucket: "Arithmetic" },
        { id: "w1_3d", label: "%", bucket: "Arithmetic" }
      ],
      hint: "'and' and 'or' are logical keywords; // and % are arithmetic operators.",
      explanation: "Logical operators combine True/False conditions; // and % divide numbers."
    },
    // Medium Q4-7
    {
      prompt: "Sort operators into Assignment (=, +=) vs Comparison (==, !=)!",
      buckets: ["Assignment", "Comparison"],
      items: [
        { id: "w1_4a", label: "=", bucket: "Assignment" },
        { id: "w1_4b", label: "+=", bucket: "Assignment" },
        { id: "w1_4c", label: "==", bucket: "Comparison" },
        { id: "w1_4d", label: "!=", bucket: "Comparison" }
      ],
      hint: "= and += store or update variables. == and != compare two values.",
      explanation: "Single = assigns a value; double == compares values."
    },
    {
      prompt: "Sort Python's special math operators into Division Tools vs Power Tool!",
      buckets: ["Division Tools", "Power Tool"],
      items: [
        { id: "w1_5a", label: "/", bucket: "Division Tools" },
        { id: "w1_5b", label: "//", bucket: "Division Tools" },
        { id: "w1_5c", label: "%", bucket: "Division Tools" },
        { id: "w1_5d", label: "**", bucket: "Power Tool" }
      ],
      hint: "/, //, and % all relate to dividing; ** raises to a power.",
      explanation: "** computes exponents (like 2 ** 3 = 8), while /, //, and % handle division and remainders."
    },
    {
      prompt: "Sort these comparison operators into Equality Checks vs Size Checks!",
      buckets: ["Equality Checks", "Size Checks"],
      items: [
        { id: "w1_6a", label: "==", bucket: "Equality Checks" },
        { id: "w1_6b", label: "!=", bucket: "Equality Checks" },
        { id: "w1_6c", label: ">=", bucket: "Size Checks" },
        { id: "w1_6d", label: "<=", bucket: "Size Checks" }
      ],
      hint: "== and != check equal/not equal; >= and <= check greater/less or equal.",
      explanation: "Equality checks test sameness; >= and <= test size order."
    },
    {
      prompt: "Match each assignment operator with its job by sorting into Adds/Multiplies vs Subtracts/Divides!",
      buckets: ["Increases Value", "Decreases Value"],
      items: [
        { id: "w1_7a", label: "+=", bucket: "Increases Value" },
        { id: "w1_7b", label: "*=", bucket: "Increases Value" },
        { id: "w1_7c", label: "-=", bucket: "Decreases Value" },
        { id: "w1_7d", label: "/=", bucket: "Decreases Value" }
      ],
      hint: "+= and *= grow positive numbers; -= and /= shrink them.",
      explanation: "+= adds, *= multiplies, -= subtracts, and /= divides a variable."
    },
    // Challenge Q8-10
    {
      prompt: "Sort each Python operator into Whole-Number Division, Remainder, Exponent, or Logic!",
      buckets: ["Math / Power", "Logic / Compare"],
      items: [
        { id: "w1_8a", label: "10 // 3", bucket: "Math / Power" },
        { id: "w1_8b", label: "2 ** 4", bucket: "Math / Power" },
        { id: "w1_8c", label: "not True", bucket: "Logic / Compare" },
        { id: "w1_8d", label: "7 != 5", bucket: "Logic / Compare" }
      ],
      hint: "// and ** compute numbers; 'not' and '!=' give True or False.",
      explanation: "Math/Power expressions give numbers; Logic/Compare expressions give booleans."
    },
    {
      prompt: "Sort expressions into 'Changes a Variable' vs 'Calculates a Value'!",
      buckets: ["Changes a Variable", "Calculates a Value"],
      items: [
        { id: "w1_9a", label: "score += 5", bucket: "Changes a Variable" },
        { id: "w1_9b", label: "lives -= 1", bucket: "Changes a Variable" },
        { id: "w1_9c", label: "8 % 3", bucket: "Calculates a Value" },
        { id: "w1_9d", label: "5 + 3 * 2", bucket: "Calculates a Value" }
      ],
      hint: "Statements with += or -= update a variable; pure expressions calculate a result.",
      explanation: "Assignment operators modify variables in memory."
    },
    {
      prompt: "Island Boss Sort! Place each item into Arithmetic, Comparison, or Assignment!",
      buckets: ["Arithmetic / Compare", "Assignment"],
      items: [
        { id: "w1_10a", label: "14 // 4", bucket: "Arithmetic / Compare" },
        { id: "w1_10b", label: "9 >= 9", bucket: "Arithmetic / Compare" },
        { id: "w1_10c", label: "coins *= 2", bucket: "Assignment" },
        { id: "w1_10d", label: "xp = 50", bucket: "Assignment" }
      ],
      hint: "= and *= store/update variables; // and >= evaluate expressions.",
      explanation: "You mastered sorting every Python operator family on Operator Island!"
    }
  ];

  return specs.map((s, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'sort_categories',
    ruleTag: `${tier(idx).toUpperCase()} • DRAG & DROP`,
    prompt: s.prompt,
    buckets: s.buckets,
    items: shuffle(s.items),
    hint: s.hint,
    explanation: s.explanation
  }));
}

/* =========================================================================
   WORLD 2: EXPRESSION ESCAPE (10 Fill in the Missing Code Challenges)
   ========================================================================= */
function buildWorld2() {
  const specs = [
    { left: "10", right: "5", result: "15", choices: ["+", "-", "*", "/"], correct: "+", hint: "10 plus 5 equals 15." },
    { left: "8", right: "2", result: "16", choices: ["+", "-", "*", "/"], correct: "*", hint: "8 multiplied by 2 equals 16." },
    { left: "12", right: "3", result: "4.0", choices: ["+", "-", "*", "/"], correct: "/", hint: "12 divided by 3 equals 4.0 in Python." },
    { left: "17", right: "5", result: "3", choices: ["/", "//", "%", "*"], correct: "//", hint: "Floor division // keeps only the whole quotient: 17 // 5 = 3." },
    { left: "17", right: "5", result: "2", choices: ["/", "//", "%", "+"], correct: "%", hint: "Modulo % gives the leftover remainder: 17 % 5 = 2." },
    { left: "2", right: "4", result: "16", choices: ["*", "**", "+", "//"], correct: "**", hint: "2 ** 4 = 2 × 2 × 2 × 2 = 16." },
    { left: "9", right: "9", result: "True", choices: ["==", "!=", ">", "<"], correct: "==", hint: "Double equals == checks if 9 equals 9 (True)." },
    { left: "5 + 2", right: "3", result: "11", choices: ["+", "-", "*", "//"], correct: "*", hint: "Multiplication runs before addition: 2 * 3 = 6, then 5 + 6 = 11." },
    { left: "(4 + 2)", right: "3", result: "18", choices: ["+", "-", "*", "/"], correct: "*", hint: "First (4 + 2) = 6, then 6 * 3 = 18." },
    { left: "25 % 4", right: "1", result: "True", choices: ["==", "!=", "<", ">"], correct: "==", hint: "25 % 4 is 1, and 1 == 1 is True!" }
  ];

  return specs.map((s, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'fill_code',
    ruleTag: `${tier(idx).toUpperCase()} • FILL MISSING CODE`,
    prompt: `Unlock Castle Door #${idx + 1}: Drag or click the missing operator to make the expression equal ${s.result}!`,
    left: s.left,
    right: s.right,
    result: s.result,
    choices: s.choices,
    correctOp: s.correct,
    hint: s.hint,
    explanation: `${s.left} ${s.correct} ${s.right} evaluates to ${s.result}!`
  }));
}

/* =========================================================================
   WORLD 3: ARITHMETIC ARCADE (10 Match the Pairs Challenges)
   ========================================================================= */
function buildWorld3() {
  const groups = [
    [
      { left: "5 + 3", right: "8" },
      { left: "4 * 3", right: "12" },
      { left: "10 - 6", right: "4" },
      { left: "12 / 3", right: "4.0" }
    ],
    [
      { left: "9 + 7", right: "16" },
      { left: "15 - 8", right: "7" },
      { left: "6 * 4", right: "24" },
      { left: "18 / 2", right: "9.0" }
    ],
    [
      { left: "20 + 15", right: "35" },
      { left: "30 - 12", right: "18" },
      { left: "7 * 5", right: "35 " }, // wait: avoid duplicate 35! let's keep all 4 unique!
      { left: "16 / 4", right: "4.0" }
    ],
    [
      { left: "10 % 3", right: "1" },
      { left: "10 // 3", right: "3" },
      { left: "2 ** 3", right: "8" },
      { left: "14 - 5", right: "9" }
    ],
    [
      { left: "19 // 4", right: "4" },
      { left: "19 % 4", right: "3" },
      { left: "3 ** 2", right: "9" },
      { left: "15 / 3", right: "5.0" }
    ],
    [
      { left: "23 // 5", right: "4" },
      { left: "23 % 5", right: "3" },
      { left: "4 ** 2", right: "16" },
      { left: "2 * 9", right: "18" }
    ],
    [
      { left: "5 ** 2", right: "25" },
      { left: "27 // 6", right: "4" },
      { left: "27 % 6", right: "3" },
      { left: "24 / 3", right: "8.0" }
    ],
    [
      { left: "5 + 3 * 2", right: "11" },
      { left: "(5 + 3) * 2", right: "16" },
      { left: "10 - 2 * 3", right: "4" },
      { left: "2 + 3 ** 2", right: "11 " }
    ],
    [
      { left: "4 * (2 + 3)", right: "20" },
      { left: "18 % 5 + 2", right: "5" },
      { left: "18 // 5 + 2", right: "5 " },
      { left: "2 ** 4 - 1", right: "15" }
    ],
    [
      { left: "(6 + 4) // 3", right: "3" },
      { left: "3 ** 3 - 7", right: "20" },
      { left: "25 % 7", right: "4" },
      { left: "(8 - 2) * 3", right: "18" }
    ]
  ];

  // Clean unique values in Q3, Q8, Q9 so no two outputs match identically
  groups[2] = [
    { left: "20 + 11", right: "31" },
    { left: "30 - 12", right: "18" },
    { left: "7 * 5", right: "35" },
    { left: "16 / 4", right: "4.0" }
  ];
  groups[7] = [
    { left: "5 + 3 * 2", right: "11" },
    { left: "(5 + 3) * 2", right: "16" },
    { left: "10 - 2 * 3", right: "4" },
    { left: "4 + 3 ** 2", right: "13" }
  ];
  groups[8] = [
    { left: "4 * (2 + 3)", right: "20" },
    { left: "18 % 5 + 4", right: "7" },
    { left: "18 // 5 + 2", right: "5" },
    { left: "2 ** 4 - 1", right: "15" }
  ];

  return groups.map((pairs, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'match_pairs',
    ruleTag: `${tier(idx).toUpperCase()} • MATCH THE PAIRS`,
    prompt: `Arcade Level ${idx + 1}: Drag or click to match each Python expression to its exact output!`,
    pairs,
    rightItems: shuffle(pairs.map(p => p.right)),
    hint: "Remember: / gives decimals like 4.0, // gives whole quotients, % gives remainders, and ** is power!",
    explanation: "Matching expressions to outputs sharpens your Python mental evaluation!"
  }));
}

/* =========================================================================
   WORLD 4: TRUTH DETECTOR (10 True/False Security Gate Sorting Challenges)
   ========================================================================= */
function buildWorld4() {
  const sets = [
    [
      { id: "w4_1a", expr: "5 > 3", answer: "TRUE", reason: "5 is greater than 3." },
      { id: "w4_1b", expr: "4 == 8", answer: "FALSE", reason: "4 does not equal 8." },
      { id: "w4_1c", expr: "7 != 2", answer: "TRUE", reason: "7 is not equal to 2." },
      { id: "w4_1d", expr: "9 < 2", answer: "FALSE", reason: "9 is not less than 2." }
    ],
    [
      { id: "w4_2a", expr: "10 == 10", answer: "TRUE", reason: "10 equals 10." },
      { id: "w4_2b", expr: "3 > 9", answer: "FALSE", reason: "3 is not greater than 9." },
      { id: "w4_2c", expr: "6 < 12", answer: "TRUE", reason: "6 is less than 12." },
      { id: "w4_2d", expr: "5 != 5", answer: "FALSE", reason: "5 equals 5, so != is False." }
    ],
    [
      { id: "w4_3a", expr: "6 <= 6", answer: "TRUE", reason: "6 is equal to 6, so <= is True." },
      { id: "w4_3b", expr: "8 >= 10", answer: "FALSE", reason: "8 is smaller than 10." },
      { id: "w4_3c", expr: "15 >= 12", answer: "TRUE", reason: "15 is greater than 12." },
      { id: "w4_3d", expr: "4 <= 1", answer: "FALSE", reason: "4 is bigger than 1." }
    ],
    [
      { id: "w4_4a", expr: "3 + 4 == 7", answer: "TRUE", reason: "3 + 4 is 7, and 7 == 7 is True." },
      { id: "w4_4b", expr: "2 * 5 > 12", answer: "FALSE", reason: "2 * 5 is 10, which is not > 12." },
      { id: "w4_4c", expr: "10 - 3 != 6", answer: "TRUE", reason: "7 is not equal to 6." },
      { id: "w4_4d", expr: "8 / 2 == 5", answer: "FALSE", reason: "8 / 2 is 4.0, not 5." }
    ],
    [
      { id: "w4_5a", expr: "10 % 3 == 1", answer: "TRUE", reason: "10 % 3 gives remainder 1." },
      { id: "w4_5b", expr: "10 // 3 == 4", answer: "FALSE", reason: "10 // 3 is 3, not 4." },
      { id: "w4_5c", expr: "2 ** 3 == 8", answer: "TRUE", reason: "2 ** 3 equals 8." },
      { id: "w4_5d", expr: "12 % 4 > 0", answer: "FALSE", reason: "12 % 4 is 0, not > 0." }
    ],
    [
      { id: "w4_6a", expr: "4 * 3 >= 12", answer: "TRUE", reason: "12 >= 12 is True." },
      { id: "w4_6b", expr: "5 + 5 < 10", answer: "FALSE", reason: "10 is equal to 10, not less." },
      { id: "w4_6c", expr: "18 // 5 == 3", answer: "TRUE", reason: "5 fits into 18 three whole times." },
      { id: "w4_6d", expr: "3 ** 2 != 9", answer: "FALSE", reason: "3 ** 2 is 9, so != 9 is False." }
    ],
    [
      { id: "w4_7a", expr: "2 + 3 * 2 == 8", answer: "TRUE", reason: "3 * 2 = 6, 2 + 6 = 8." },
      { id: "w4_7b", expr: "2 + 3 * 2 == 10", answer: "FALSE", reason: "Multiply runs first, giving 8, not 10." },
      { id: "w4_7c", expr: "(2 + 3) * 2 == 10", answer: "TRUE", reason: "Parentheses give 5 * 2 = 10." },
      { id: "w4_7d", expr: "15 % 4 == 2", answer: "FALSE", reason: "15 % 4 is 3, not 2." }
    ],
    [
      { id: "w4_8a", expr: "True and True", answer: "TRUE", reason: "Both sides are True." },
      { id: "w4_8b", expr: "True and False", answer: "FALSE", reason: "AND needs both sides True." },
      { id: "w4_8c", expr: "False or True", answer: "TRUE", reason: "OR needs at least one True." },
      { id: "w4_8d", expr: "not True", answer: "FALSE", reason: "NOT flips True to False." }
    ],
    [
      { id: "w4_9a", expr: "(5 > 2) and (4 < 9)", answer: "TRUE", reason: "Both 5 > 2 and 4 < 9 are True." },
      { id: "w4_9b", expr: "(5 < 2) and (4 < 9)", answer: "FALSE", reason: "5 < 2 is False, so AND is False." },
      { id: "w4_9c", expr: "(5 < 2) or (4 < 9)", answer: "TRUE", reason: "4 < 9 is True, so OR is True." },
      { id: "w4_9d", expr: "not (8 == 8)", answer: "FALSE", reason: "8 == 8 is True; NOT flips it to False." }
    ],
    [
      { id: "w4_10a", expr: "(10 % 2 == 0) and (3 ** 2 == 9)", answer: "TRUE", reason: "10 is even AND 3 squared is 9." },
      { id: "w4_10b", expr: "(7 % 2 == 0) or (4 > 10)", answer: "FALSE", reason: "Both sides are False." },
      { id: "w4_10c", expr: "not (5 + 2 * 3 == 21)", answer: "TRUE", reason: "5 + 6 is 11 (False), and NOT False is True!" },
      { id: "w4_10d", expr: "(17 // 5) > 4", answer: "FALSE", reason: "17 // 5 is 3, which is not > 4." }
    ]
  ];

  return sets.map((items, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'tf_scanner',
    ruleTag: `${tier(idx).toUpperCase()} • TRUE / FALSE SCANNER`,
    prompt: `Security Gate #${idx + 1}: Drag or place each expression into TRUE (Open Gate) or FALSE (Close Gate)!`,
    items: shuffle(items),
    hint: "Evaluate each side carefully (multiply before adding!) and check whether the comparison is True or False.",
    explanation: "Comparison and logical expressions always evaluate to True or False."
  }));
}

/* =========================================================================
   WORLD 5: VARIABLE VILLAGE (10 Variable Manipulation Challenges)
   ========================================================================= */
function buildWorld5() {
  const specs = [
    { start: 10, lines: ["score = 10", "score += 5"], target: 15, ops: ["+=", "-=", "*="], expectedOp: "+=", stepVal: 5, hint: "+= 5 adds 5 to 10 to get 15." },
    { start: 20, lines: ["coins = 20", "coins -= 7"], target: 13, ops: ["+=", "-=", "*="], expectedOp: "-=", stepVal: 7, hint: "-= 7 subtracts 7 from 20 to get 13." },
    { start: 6, lines: ["gems = 6", "gems *= 4"], target: 24, ops: ["+=", "-=", "*="], expectedOp: "*=", stepVal: 4, hint: "*= 4 multiplies 6 by 4 to get 24." },
    { start: 18, lines: ["apples = 18", "apples /= 3"], target: 6, ops: ["/=", "+=", "-="], expectedOp: "/=", stepVal: 3, hint: "/= 3 divides 18 by 3 to get 6.0." },
    { start: 10, lines: ["score = 10", "score += 5", "score -= 2"], target: 13, predictMode: true, hint: "10 + 5 = 15, then 15 - 2 = 13!" },
    { start: 5, lines: ["xp = 5", "xp *= 3", "xp += 4"], target: 19, predictMode: true, hint: "5 * 3 = 15, then 15 + 4 = 19!" },
    { start: 24, lines: ["tickets = 24", "tickets //= 5", "tickets += 6"], target: 10, predictMode: true, hint: "24 // 5 = 4 whole groups, then 4 + 6 = 10!" },
    { start: 8, lines: ["energy = 8", "energy += 4", "energy *= 2", "energy -= 5"], target: 19, predictMode: true, hint: "8 + 4 = 12 → 12 * 2 = 24 → 24 - 5 = 19!" },
    { start: 17, lines: ["cookies = 17", "cookies %= 5", "cookies *= 6"], target: 12, predictMode: true, hint: "17 % 5 = 2 leftovers, then 2 * 6 = 12!" },
    { start: 3, lines: ["power = 3", "power **= 2", "power += 6", "power *= 2"], target: 30, predictMode: true, hint: "3 ** 2 = 9 → 9 + 6 = 15 → 15 * 2 = 30!" }
  ];

  return specs.map((s, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'var_lab',
    ruleTag: `${tier(idx).toUpperCase()} • VARIABLE LAB`,
    prompt: s.predictMode
      ? `Follow how the variable updates line by line, enter the final value, and click Run Update!`
      : `Choose the assignment operator that updates ${s.start} to ${s.target}, then click Run Update!`,
    start: s.start,
    lines: s.lines,
    target: s.target,
    predictMode: Boolean(s.predictMode),
    ops: s.ops || [],
    expectedOp: s.expectedOp || null,
    stepVal: s.stepVal || 0,
    hint: s.hint,
    explanation: `After running all updates, the final variable value is ${s.target}!`
  }));
}

/* =========================================================================
   WORLD 6: LOGIC LAB (10 Interactive Switch Puzzles)
   ========================================================================= */
function buildWorld6() {
  const specs = [
    { prompt: "Flip Switch A to True and Switch B to True so `A and B` turns the robot ON (True)!", op: "and", fixedOp: true, target: true, reqA: true, reqB: true, code: "A and B", hint: "With AND, BOTH Switch A and Switch B must be True!" },
    { prompt: "Set Switch A = True and Switch B = False, and observe `A or B` turning the robot ON (True)!", op: "or", fixedOp: true, target: true, reqA: true, reqB: false, code: "A or B", hint: "With OR, only ONE switch needs to be True!" },
    { prompt: "Use the NOT switch! Set Switch A to False so `not A` turns the robot ON (True)!", op: "not", fixedOp: true, target: true, reqA: false, reqB: null, code: "not A", hint: "NOT flips False into True!" },
    { prompt: "Make `True and False` by setting Switch A = True and Switch B = False — watch the robot stay OFF (False)!", op: "and", fixedOp: true, target: false, reqA: true, reqB: false, code: "A and B", hint: "Set Switch A = True and Switch B = False to test True and False = False." },
    { prompt: "Test `(5 > 3) and (8 > 6)`! Choose the operator that checks if BOTH conditions are True!", op: "and", fixedOp: false, target: true, reqA: true, reqB: true, code: "(5 > 3) [op] (8 > 6)", hint: "5 > 3 is True and 8 > 6 is True; pick 'and'!" },
    { prompt: "Given Switch A = False (5 < 3) and Switch B = True (8 > 6), pick the operator that outputs True!", op: "or", fixedOp: false, target: true, reqA: false, reqB: true, code: "(5 < 3) [op] (8 > 6)", hint: "Since one condition is True, 'or' outputs True!" },
    { prompt: "Switch A = True (5 > 3). Pick the operator that reverses True to False!", op: "not", fixedOp: false, target: false, reqA: true, reqB: null, code: "[op] (5 > 3)", hint: "'not' reverses True to False!" },
    { prompt: "Rule: `has_ticket and not is_closed`. Set Switch A (has_ticket) and Switch B (is_closed) so the gate opens (True)!", op: "and_not", fixedOp: true, target: true, reqA: true, reqB: false, code: "has_ticket and not is_closed", hint: "We need has_ticket = True AND is_closed = False!" },
    { prompt: "Rule: `(score >= 50) or (vip == True)`. Set Switch A = False and Switch B = True to open the VIP gate!", op: "or", fixedOp: true, target: true, reqA: false, reqB: true, code: "(score >= 50) or (vip == True)", hint: "Set Switch A (score >= 50) to False and Switch B (vip) to True!" },
    { prompt: "Space Lock! Make `(A and B)` output True while `C` is False in `(A and B) and not C`!", op: "and_not", fixedOp: true, target: true, reqA: true, reqB: false, code: "(10 > 4) and not (2 > 9)", hint: "10 > 4 is True and 2 > 9 is False!" }
  ];

  return specs.map((s, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'logic_switches',
    ruleTag: `${tier(idx).toUpperCase()} • LOGIC SWITCH PUZZLE`,
    prompt: s.prompt,
    opMode: s.op,
    fixedOp: s.fixedOp,
    target: s.target,
    reqA: s.reqA,
    reqB: s.reqB,
    code: s.code,
    hint: s.hint,
    explanation: `${s.code} evaluates to ${s.target ? 'True' : 'False'}!`
  }));
}

/* =========================================================================
   WORLD 7: CODE RUNNER CITY (10 Run the Python Code Challenges)
   ========================================================================= */
function buildWorld7() {
  const specs = [
    { code: "a = 5\nb = 3\nprint(a + b)", output: "8", hint: "5 + 3 = 8." },
    { code: "x = 12\ny = 4\nprint(x - y)", output: "8", hint: "12 - 4 = 8." },
    { code: "trays = 4\ncakes = 6\nprint(trays * cakes)", output: "24", hint: "4 * 6 = 24." },
    { code: "score = 10\nscore *= 2\nprint(score)", output: "20", hint: "10 * 2 = 20." },
    { code: "cookies = 19\nprint(cookies // 5)", output: "3", hint: "19 // 5 gives the whole quotient 3." },
    { code: "cookies = 19\nprint(cookies % 5)", output: "4", hint: "19 % 5 gives the leftover remainder 4." },
    { code: "power = 2 ** 4\nprint(power)", output: "16", hint: "2 * 2 * 2 * 2 = 16." },
    { code: "a = 4\nb = 3\nprint(a + b * 2)", output: "10", hint: "Multiply b * 2 = 6 first, then add 4 to get 10!" },
    { code: "x = 5\ny = 3\nprint((x + y) * 2)", output: "16", hint: "Parentheses first: (5 + 3) = 8, then 8 * 2 = 16!" },
    { code: "# Typed input: 7\ncoins = int(input(\"Coins? \"))\nbonus = coins + 5\nprint(bonus)", output: "12", hint: "int() turns input text \"7\" into 7, then 7 + 5 = 12!" }
  ];

  return specs.map((s, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'code_runner',
    ruleTag: `${tier(idx).toUpperCase()} • RUN PYTHON CODE`,
    prompt: `City Terminal #${idx + 1}: Read the Python program, enter your predicted output, and click Run Code!`,
    code: s.code,
    expected: s.output,
    hint: s.hint,
    explanation: `Executing the program prints ${s.output} in the terminal!`
  }));
}

/* =========================================================================
   WORLD 8: PRECEDENCE PALACE (10 Arrange Execution Order Challenges)
   ========================================================================= */
function buildWorld8() {
  const specs = [
    { expr: "5 + 3 * 2", steps: ["Multiply: 3 * 2 = 6", "Add: 5 + 6 = 11"], finalVal: "11", hint: "Multiplication (*) runs before addition (+)." },
    { expr: "10 - 4 * 2", steps: ["Multiply: 4 * 2 = 8", "Subtract: 10 - 8 = 2"], finalVal: "2", hint: "Multiply 4 * 2 first, then subtract from 10." },
    { expr: "(5 + 3) * 2", steps: ["Parentheses: (5 + 3) = 8", "Multiply: 8 * 2 = 16"], finalVal: "16", hint: "Parentheses ( ) always run first!" },
    { expr: "2 + 3 ** 2", steps: ["Exponent: 3 ** 2 = 9", "Add: 2 + 9 = 11"], finalVal: "11", hint: "Exponents (**) run before addition (+)." },
    { expr: "20 - 12 // 4", steps: ["Floor Division: 12 // 4 = 3", "Subtract: 20 - 3 = 17"], finalVal: "17", hint: "Floor division (//) runs before subtraction (-)." },
    { expr: "4 + 17 % 5", steps: ["Modulo: 17 % 5 = 2", "Add: 4 + 2 = 6"], finalVal: "6", hint: "Modulo (%) runs before addition (+)." },
    { expr: "(4 + 2) * 3 - 5", steps: ["Parentheses: (4 + 2) = 6", "Multiply: 6 * 3 = 18", "Subtract: 18 - 5 = 13"], finalVal: "13", hint: "Brackets → Multiply → Subtract!" },
    { expr: "2 * 3 ** 2 + 1", steps: ["Exponent: 3 ** 2 = 9", "Multiply: 2 * 9 = 18", "Add: 18 + 1 = 19"], finalVal: "19", hint: "Exponent (**) runs before Multiply (*), then Add (+)!" },
    { expr: "(10 - 4) // 2 + 5", steps: ["Parentheses: (10 - 4) = 6", "Floor Division: 6 // 2 = 3", "Add: 3 + 5 = 8"], finalVal: "8", hint: "Parentheses first, then //, then +!" },
    { expr: "(3 + 2) * 2 ** 2 - 4", steps: ["Parentheses: (3 + 2) = 5", "Exponent: 2 ** 2 = 4", "Multiply: 5 * 4 = 20", "Subtract: 20 - 4 = 16"], finalVal: "16", hint: "Order: ( ) → ** → * → -!" }
  ];

  return specs.map((s, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'order_arrange',
    ruleTag: `${tier(idx).toUpperCase()} • EXECUTION ORDER`,
    prompt: `Arrange the operations in the exact order Python solves: ${s.expr}`,
    expr: s.expr,
    expectedSteps: s.steps,
    scrambledSteps: shuffle(s.steps),
    finalVal: s.finalVal,
    hint: s.hint,
    explanation: `Evaluating ${s.expr} step by step gives ${s.finalVal}!`
  }));
}

/* =========================================================================
   WORLD 9: DEBUGGING JUNGLE (10 Find & Fix Error Challenges)
   ========================================================================= */
function buildWorld9() {
  const specs = [
    {
      story: "Jungle dispenser should add 6 and 4 to make 10, not subtract!",
      broken: "total = 6 - 4",
      brokenOut: "2",
      targetOut: "10",
      fixes: ["total = 6 + 4", "total = 6 * 4", "total = 6 // 4"],
      correctFix: "total = 6 + 4",
      hint: "Change - to + so 6 + 4 = 10."
    },
    {
      story: "Byte wants 4 boxes × 5 bananas = 20, but wrote + instead of *!",
      broken: "bananas = 4 + 5",
      brokenOut: "9",
      targetOut: "20",
      fixes: ["bananas = 4 * 5", "bananas = 4 ** 5", "bananas = 4 // 5"],
      correctFix: "bananas = 4 * 5",
      hint: "Use * to multiply 4 and 5!"
    },
    {
      story: "Machine needs the leftover cookies from 17 divided by 5 (remainder 2), not whole boxes!",
      broken: "leftover = 17 // 5",
      brokenOut: "3",
      targetOut: "2",
      fixes: ["leftover = 17 % 5", "leftover = 17 / 5", "leftover = 17 - 5"],
      correctFix: "leftover = 17 % 5",
      hint: "Modulo % finds the remainder (2)!"
    },
    {
      story: "Bridge sensor needs whole boxes from 22 mangoes packed 5 per crate (answer 4), not a decimal!",
      broken: "crates = 22 / 5",
      brokenOut: "4.4",
      targetOut: "4",
      fixes: ["crates = 22 // 5", "crates = 22 % 5", "crates = 22 * 5"],
      correctFix: "crates = 22 // 5",
      hint: "Floor division // drops the decimal and gives 4 whole crates!"
    },
    {
      story: "Power crystal should compute 2 raised to the 4th power (16), not 2 * 4!",
      broken: "power = 2 * 4",
      brokenOut: "8",
      targetOut: "16",
      fixes: ["power = 2 ** 4", "power = 2 + 4", "power = 2 // 4"],
      correctFix: "power = 2 ** 4",
      hint: "Use ** for exponents: 2 ** 4 = 16!"
    },
    {
      story: "input() gives text! Byte must convert `n = input()` with `int()` before adding `5` (when input is `4`, answer should be `9`)!",
      broken: "n = input()\nprint(n + 5)",
      brokenOut: "TypeError",
      targetOut: "9",
      fixes: ["n = int(input())\nprint(n + 5)", "n = str(input())\nprint(n + 5)", "n = input()\nprint(n - 5)"],
      correctFix: "n = int(input())\nprint(n + 5)",
      hint: "Wrap input() in int(input()) so Python turns the entered text into an integer before + 5!"
    },
    {
      story: "Byte wanted to add 5 + 3 FIRST, then multiply by 2 to get 16!",
      broken: "ans = 5 + 3 * 2",
      brokenOut: "11",
      targetOut: "16",
      fixes: ["ans = (5 + 3) * 2", "ans = 5 + (3 * 2)", "ans = 5 * 3 + 2"],
      correctFix: "ans = (5 + 3) * 2",
      hint: "Wrap (5 + 3) in parentheses so addition happens first!"
    },
    {
      story: "Scoreboard starts at 10 and should ADD 5 to become 15, not reset to 5!",
      broken: "score = 10\nscore = 5",
      brokenOut: "5",
      targetOut: "15",
      fixes: ["score = 10\nscore += 5", "score = 10\nscore -= 5", "score = 10\nscore *= 5"],
      correctFix: "score = 10\nscore += 5",
      hint: "Use += 5 to add 5 onto score instead of overwriting it with = 5!"
    },
    {
      story: "Gate needs BOTH conditions True (`True` output), so use 'and' instead of 'or' when checking `5 > 3` and `2 > 8` should be False? Wait: Byte wants `(5 > 3) ___ (8 > 6)` to output True only when BOTH are True!",
      broken: "gate = (5 > 3) and (2 > 6)",
      brokenOut: "False",
      targetOut: "True",
      fixes: ["gate = (5 > 3) or (2 > 6)", "gate = (5 < 3) and (2 > 6)", "gate = not (5 > 3)"],
      correctFix: "gate = (5 > 3) or (2 > 6)",
      hint: "Since 5 > 3 is True and 2 > 6 is False, using 'or' makes the result True!"
    },
    {
      story: "Final Jungle Machine! Fix the order so `(4 + 2) * 3 - 10 % 3` gives 17 instead of running without brackets!",
      broken: "res = 4 + 2 * 3 - 10 % 3",
      brokenOut: "9",
      targetOut: "17",
      fixes: ["res = (4 + 2) * 3 - 10 % 3", "res = 4 + (2 * 3) - 10 % 3", "res = 4 + 2 * (3 - 10) % 3"],
      correctFix: "res = (4 + 2) * 3 - 10 % 3",
      hint: "(4 + 2) = 6, 6 * 3 = 18, 10 % 3 = 1, 18 - 1 = 17!"
    }
  ];

  return specs.map((s, idx) => ({
    id: idx + 1,
    difficulty: tier(idx),
    type: 'debug_fix',
    ruleTag: `${tier(idx).toUpperCase()} • DEBUG & RUN`,
    prompt: `${s.story} Choose the fix and click Run Fixed Code!`,
    broken: s.broken,
    brokenOut: s.brokenOut,
    targetOut: s.targetOut,
    fixes: shuffle(s.fixes),
    correctFix: s.correctFix,
    hint: s.hint,
    explanation: `Repairing the code produces ${s.targetOut}!`
  }));
}

/* =========================================================================
   WORLD 10: PYTHON SPACE MISSION (10 Mixed Boss Challenges — 1 of Each Type!)
   ========================================================================= */
function buildWorld10() {
  return [
    // 1. Drag and drop
    {
      id: 1,
      difficulty: 'Easy',
      type: 'sort_categories',
      ruleTag: "MISSION 1 • DRAG & DROP",
      prompt: "Sort these rocket fuel operators into Whole/Power vs Comparison!",
      buckets: ["Whole / Power", "Comparison"],
      items: shuffle([
        { id: "w10_1a", label: "//", bucket: "Whole / Power" },
        { id: "w10_1b", label: "**", bucket: "Whole / Power" },
        { id: "w10_1c", label: ">=", bucket: "Comparison" },
        { id: "w10_1d", label: "!=", bucket: "Comparison" }
      ]),
      hint: "// and ** compute numbers; >= and != return True or False.",
      explanation: "Operators stay organized by what kind of value they produce!"
    },
    // 2. Match pairs
    {
      id: 2,
      difficulty: 'Easy',
      type: 'match_pairs',
      ruleTag: "MISSION 2 • MATCH PAIRS",
      prompt: "Match each space telemetry expression with its exact Python output!",
      pairs: [
        { left: "3 ** 3", right: "27" },
        { left: "22 // 7", right: "3" },
        { left: "22 % 7", right: "1" },
        { left: "14 / 2", right: "7.0" }
      ],
      rightItems: shuffle(["27", "3", "1", "7.0"]),
      hint: "3 ** 3 = 27, 22 // 7 = 3, 22 % 7 = 1, 14 / 2 = 7.0.",
      explanation: "All four telemetry values matched!"
    },
    // 3. Fill missing operators
    {
      id: 3,
      difficulty: 'Easy',
      type: 'fill_code',
      ruleTag: "MISSION 3 • MISSING OPERATOR",
      prompt: "Fill the missing operator to check rocket readiness: `3 * 4 [ ? ] 12` → `True`!",
      left: "3 * 4",
      right: "12",
      result: "True",
      choices: ["==", "!=", ">", "<"],
      correctOp: "==",
      hint: "3 * 4 equals 12, so == gives True!",
      explanation: "3 * 4 == 12 evaluates to True!"
    },
    // 4. Predict output
    {
      id: 4,
      difficulty: 'Medium',
      type: 'predict_output',
      ruleTag: "MISSION 4 • PREDICT OUTPUT",
      prompt: "Predict the exact output of Byte's thruster calculation!",
      code: "print(4 + 3 * 2 ** 2)",
      expected: "16",
      hint: "First 2 ** 2 = 4, then 3 * 4 = 12, then 4 + 12 = 16!",
      explanation: "Exponents first (4), multiply next (12), add last (16)!"
    },
    // 5. Run code
    {
      id: 5,
      difficulty: 'Medium',
      type: 'code_runner',
      ruleTag: "MISSION 5 • RUN CODE",
      prompt: "Run the shield program in Byte's Space Terminal and verify the output!",
      code: "shield = 8\nshield += 7\nprint(shield % 4)",
      expected: "3",
      hint: "shield becomes 15; 15 % 4 leaves remainder 3.",
      explanation: "8 + 7 = 15, and 15 % 4 = 3!"
    },
    // 6. Arrange execution order
    {
      id: 6,
      difficulty: 'Medium',
      type: 'order_arrange',
      ruleTag: "MISSION 6 • EXECUTION ORDER",
      prompt: "Arrange the exact order Python solves: `(6 + 2) * 3 - 4`",
      expr: "(6 + 2) * 3 - 4",
      expectedSteps: ["Parentheses: (6 + 2) = 8", "Multiply: 8 * 3 = 24", "Subtract: 24 - 4 = 20"],
      scrambledSteps: shuffle(["Parentheses: (6 + 2) = 8", "Multiply: 8 * 3 = 24", "Subtract: 24 - 4 = 20"]),
      finalVal: "20",
      hint: "Brackets first, then multiply, then subtract!",
      explanation: "(6 + 2) * 3 - 4 = 20!"
    },
    // 7. Debug program
    {
      id: 7,
      difficulty: 'Medium',
      type: 'debug_fix',
      ruleTag: "MISSION 7 • DEBUG PROGRAM",
      prompt: "Fuel calculator should double `fuel = 10` then add `5` to get `25`, but got `30`! Fix the order!",
      broken: "fuel = 10\nfuel += 5\nfuel *= 2",
      brokenOut: "30",
      targetOut: "25",
      fixes: ["fuel = 10\nfuel *= 2\nfuel += 5", "fuel = 10\nfuel += 2\nfuel *= 5", "fuel = 10\nfuel -= 5\nfuel *= 2"],
      correctFix: "fuel = 10\nfuel *= 2\nfuel += 5",
      hint: "Multiply 10 *= 2 first (20), then add += 5 (25)!",
      explanation: "10 * 2 + 5 = 25!"
    },
    // 8. Build expression
    {
      id: 8,
      difficulty: 'Challenge',
      type: 'build_expr',
      ruleTag: "MISSION 8 • BUILD EXPRESSION",
      prompt: "Drag or click blocks to build an expression equal to `24` using `(`, `5`, `+`, `3`, `)`, `*`, `3`!",
      target: 24,
      blocks: ["(", "5", "+", "3", ")", "*", "3"],
      hint: "Group (5 + 3) = 8, then multiply by 3 to get 24!",
      explanation: "(5 + 3) * 3 = 24!"
    },
    // 9. Update variables
    {
      id: 9,
      difficulty: 'Challenge',
      type: 'var_lab',
      ruleTag: "MISSION 9 • UPDATE VARIABLES",
      prompt: "Trace how `orbit` changes step by step and enter its final value!",
      start: 4,
      lines: ["orbit = 4", "orbit **= 2", "orbit += 9", "orbit //= 5"],
      target: 5,
      predictMode: true,
      ops: [],
      expectedOp: null,
      stepVal: 0,
      hint: "4 ** 2 = 16 → 16 + 9 = 25 → 25 // 5 = 5!",
      explanation: "After **= 2, += 9, and //= 5, orbit becomes 5!"
    },
    // 10. Real-life Python challenge
    {
      id: 10,
      difficulty: 'Challenge',
      type: 'reallife_challenge',
      ruleTag: "MISSION 10 • FINAL SPACE CHALLENGE",
      prompt: "Byte packs 34 space snacks into crates of 6, then gives 2 bonus snacks to the crew. What does `(34 % 6) + 2` output?",
      code: "leftover = 34 % 6\ntotal_crew_snacks = leftover + 2\nprint(total_crew_snacks)",
      expected: "6",
      hint: "34 divided by 6 is 5 with remainder 4 (34 % 6 = 4). Then 4 + 2 = 6!",
      explanation: "34 % 6 = 4 leftovers, plus 2 bonus snacks = 6 snacks!"
    }
  ];
}

const WORLD_BUILDERS = [
  buildWorld1,
  buildWorld2,
  buildWorld3,
  buildWorld4,
  buildWorld5,
  buildWorld6,
  buildWorld7,
  buildWorld8,
  buildWorld9,
  buildWorld10
];

export function getWorldQuestions(worldIndex = 0) {
  const builder = WORLD_BUILDERS[worldIndex] || WORLD_BUILDERS[0];
  return builder();
}

export function makeQuestion(worldIndex = 0, qIndex = 0) {
  const list = getWorldQuestions(worldIndex);
  return list[qIndex % list.length];
}
