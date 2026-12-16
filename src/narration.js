/* =========================================================================
   NARRATION SCRIPTS (1:1 Parity with UI Paragraph Text & Questions ONLY)
   Content Policy: NEVER narrate titles, headings, or section labels.
   ========================================================================= */
import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio.js';

export const NARRATION_ENTRIES = {
  wonder_mystery: {
    text: "Byte has arrived at a magical number kingdom, where the kingdom's Magic Calculator has stopped working! Byte has a mystery! What will the calculator show for 5 plus 3 times 2: 16 or 11?",
    style: "question"
  },
  wonder_discovery: {
    text: "Awesome! First, Python multiplies 3 times 2 to get 6, then adds 5 plus 6 to get 11! Python follows a special order when solving expressions. Here, times and plus are operators, 5, 3, and 2 are operands, and the full calculation is an expression! Now let's explore the story!",
    style: "celebration"
  },
  story_intro: {
    text: "Hello, Explorer! Welcome to the Coding Carnival! Today, something unusual has happened. All the robots in the carnival have stopped working. The robot chef cannot prepare food, the ticket machine cannot calculate prices, and the game robot cannot check scores. Byte discovers that the robots have forgotten how to understand mathematical instructions in Python! Can you help Byte repair the carnival using Python operators and expressions?",
    style: "question"
  },
  story_1: {
    text: "Byte discovers that robots need instructions to perform tasks. Python is a programming language that helps humans communicate instructions to computers. When we write print Hello Explorer, Python follows the exact instruction we give it!",
    style: "statement"
  },
  story_2: {
    text: "Magical operator symbols float around Byte! In 5 plus 3, 5 is the first operand, plus is the operator, 3 is the second operand, and 8 is the result. Operators are special symbols or keywords that perform operations on values!",
    style: "emphasis"
  },
  story_3: {
    text: "Welcome to the Arithmetic Food Factory! The robot chef uses plus to add burgers, minus to remove snacks, star to multiply trays, slash to divide pizzas, double slash for floor division, percent for leftovers, and double star for exponents!",
    style: "celebration"
  },
  story_4: {
    text: "Next is the Expression Builder Machine! An expression combines values, variables, and operators to produce a result. In 10 plus 5 times 2, Python evaluates 5 times 2 to get 10, then adds 10 to produce 20!",
    style: "statement"
  },
  story_5: {
    text: "At the True or False Security Gate, two robot guards compare two values! Comparison operators like equal to, not equal to, greater than, and less than always return either True or False!",
    style: "emphasis"
  },
  story_6: {
    text: "Now meet the Logical Decision Robot! And needs BOTH conditions to be True, or needs AT LEAST ONE condition to be True, and not reverses a True or False result!",
    style: "statement"
  },
  story_7: {
    text: "Inside the Variable Upgrade Workshop, assignment operators update scores! If score starts at 10, score plus equals 5 changes it to 15. You can also use minus equals, star equals, and slash equals!",
    style: "emphasis"
  },
  story_8: {
    text: "Fantastic work, Explorer! You helped Byte repair every machine in the Coding Carnival. Now you understand how Python uses operators and expressions to perform amazing tasks. But can you use these symbols yourself? Let's enter the Simulation Lab!",
    style: "celebration"
  },
  sim_1: {
    text: "Click the operator buttons and adjust the numbers on Byte's Operator Discovery Machine to see how operands, operators, and outputs connect!",
    style: "encouragement"
  },
  sim_2: {
    text: "Drag and arrange the number and operator blocks into the workspace to build an expression that hits the target output!",
    style: "statement"
  },
  sim_3: {
    text: "Byte's café code has bugs! Inspect the expected output and repair each broken expression!",
    style: "question"
  },
  reflect_1: {
    text: "Byte wants to know what you learned! Explain how an operator and an expression are different. Give one Python example.",
    style: "thinking"
  },
  feedback_correct: {
    text: "Correct! Awesome Python skills!",
    style: "celebration"
  },
  feedback_incorrect: {
    text: "Not quite! Keep going!",
    style: "encouragement"
  },
  feedback_reflect: {
    text: "Outstanding reflection! Byte's Robot Café is officially fixed!",
    style: "celebration"
  }
};

export function wonderMysteryNarration() {
  return [ask(NARRATION_ENTRIES.wonder_mystery.text)];
}

export function wonderDiscoveryNarration() {
  return [celebrate(NARRATION_ENTRIES.wonder_discovery.text)];
}

export function getStoryNarration(sceneKey) {
  const entry = NARRATION_ENTRIES[sceneKey] || NARRATION_ENTRIES[`story_${sceneKey}`];
  if (!entry) return [];
  const fn = entry.style === 'celebration' ? celebrate
    : entry.style === 'emphasis' ? emphasize
    : entry.style === 'encouragement' ? instruct
    : entry.style === 'question' ? ask
    : say;
  return [fn(entry.text)];
}

export function simulateStationIntro(stationNum) {
  const entry = NARRATION_ENTRIES[`sim_${stationNum}`];
  if (!entry) return [];
  const fn = entry.style === 'question' ? ask
    : entry.style === 'encouragement' ? instruct
    : say;
  return [fn(entry.text)];
}

export function reflectQuestionNarration() {
  return [
    think(NARRATION_ENTRIES.reflect_1.text)
  ];
}
