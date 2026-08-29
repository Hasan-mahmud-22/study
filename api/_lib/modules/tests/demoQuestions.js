const BANK = {
  mathematics: [
    ['If 3x + 5 = 20, what is x?', ['3', '5', '8', '15'], 'b', 'Subtract 5, then divide 15 by 3.'],
    ['What is 15% of 200?', ['15', '20', '30', '45'], 'c', '0.15 × 200 = 30.'],
    ['A rectangle has length 8 and width 5. What is its area?', ['13', '26', '40', '80'], 'c', 'Area equals length × width: 8 × 5 = 40.'],
    ['What is the next number: 2, 6, 12, 20, 30, ...?', ['36', '40', '42', '44'], 'c', 'The differences are 4, 6, 8, 10, then 12; 30 + 12 = 42.'],
    ['Simplify 2³ × 2².', ['2⁵', '4⁵', '2⁶', '4⁶'], 'a', 'For equal bases, add exponents: 2^(3+2) = 2⁵.'],
    ['The average of 6, 8, and 10 is:', ['7', '8', '9', '10'], 'b', '(6 + 8 + 10) / 3 = 8.'],
    ['What is √144?', ['10', '11', '12', '14'], 'c', '12 × 12 = 144.'],
    ['A $50 item is discounted by 20%. What is the sale price?', ['$10', '$30', '$40', '$45'], 'c', 'The discount is $10, so the sale price is $40.'],
    ['Which fraction is equal to 0.75?', ['1/4', '1/2', '3/4', '4/3'], 'c', '0.75 = 75/100 = 3/4.'],
    ['If y = 2x + 1 and x = 4, what is y?', ['7', '8', '9', '10'], 'c', 'Substitute x = 4: y = 2(4) + 1 = 9.'],
    ['What is the perimeter of a square with side length 7?', ['14', '21', '28', '49'], 'c', 'A square has four equal sides: 4 × 7 = 28.'],
    ['Solve: 5(x − 2) = 25.', ['3', '5', '7', '10'], 'c', 'Divide by 5 to get x − 2 = 5, so x = 7.'],
  ],
  english: [
    ['Choose the sentence with correct subject-verb agreement.', ['The list of items are on the desk.', 'The list of items is on the desk.', 'The items list is on the desk.', 'The list are on the desk.'], 'b', 'The subject “list” is singular, so it takes “is.”'],
    ['Which word is closest in meaning to “abundant”?', ['Scarce', 'Plentiful', 'Hidden', 'Fragile'], 'b', '“Abundant” means existing in large quantities.'],
    ['Choose the correctly punctuated sentence.', ['After dinner we went, for a walk.', 'After dinner, we went for a walk.', 'After, dinner we went for a walk.', 'After dinner we, went for a walk.'], 'b', 'An introductory phrase is followed by a comma.'],
    ['What is the antonym of “reluctant”?', ['Unwilling', 'Hesitant', 'Eager', 'Careful'], 'c', '“Eager” is the opposite of unwilling or reluctant.'],
    ['Identify the adverb: “She answered the question confidently.”', ['She', 'answered', 'question', 'confidently'], 'd', '“Confidently” modifies the verb “answered.”'],
    ['Choose the correct form: “Neither of the answers ___ correct.”', ['are', 'were', 'is', 'be'], 'c', '“Neither” is singular in standard usage.'],
    ['Which is a complete sentence?', ['Because the rain stopped.', 'Running through the park.', 'The rain stopped suddenly.', 'While we waited.'], 'c', 'It has a subject and a complete predicate.'],
    ['Choose the best transition: “The route was longer. ___, it was safer.”', ['However', 'For example', 'Similarly', 'Therefore'], 'a', '“However” signals contrast.'],
    ['Which word is spelled correctly?', ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'], 'c', '“Accommodate” contains two c’s and two m’s.'],
    ['Choose the active-voice sentence.', ['The report was written by Mina.', 'Mina wrote the report.', 'The report had been written.', 'The report is being written.'], 'b', 'The subject Mina directly performs the action.'],
    ['What does “infer” mean?', ['To state directly', 'To conclude from evidence', 'To memorize', 'To disagree'], 'b', 'To infer is to reach a conclusion based on evidence.'],
    ['Select the correct pronoun: “The teacher spoke to Rina and ___.”', ['I', 'me', 'my', 'mine'], 'b', 'The pronoun is the object of “to,” so “me” is correct.'],
  ],
  science: [
    ['Which organelle is known as the powerhouse of the cell?', ['Nucleus', 'Mitochondrion', 'Ribosome', 'Golgi apparatus'], 'b', 'Mitochondria produce most cellular ATP.'],
    ['What is the chemical formula for water?', ['CO₂', 'O₂', 'H₂O', 'NaCl'], 'c', 'Water contains two hydrogen atoms and one oxygen atom.'],
    ['Which force keeps planets in orbit around the Sun?', ['Friction', 'Magnetism', 'Gravity', 'Buoyancy'], 'c', 'Gravity attracts planets toward the Sun.'],
    ['Plants primarily absorb which gas for photosynthesis?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], 'c', 'Plants use carbon dioxide to produce glucose.'],
    ['At sea level, pure water boils at:', ['0°C', '50°C', '100°C', '212°C only'], 'c', 'The Celsius boiling point at standard pressure is 100°C.'],
    ['Which blood cells help fight infection?', ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma only'], 'b', 'White blood cells are central to immune defense.'],
    ['Which state of matter has a definite volume but no definite shape?', ['Solid', 'Liquid', 'Gas', 'Plasma'], 'b', 'A liquid takes the shape of its container but keeps its volume.'],
    ['What is the closest star to Earth?', ['Sirius', 'Alpha Centauri', 'The Sun', 'Polaris'], 'c', 'The Sun is Earth’s nearest star.'],
    ['An object at rest tends to remain at rest. This describes:', ['Newton’s first law', 'Newton’s second law', 'Newton’s third law', 'The law of gravitation'], 'a', 'Newton’s first law is the law of inertia.'],
    ['A substance with pH 3 is:', ['Acidic', 'Neutral', 'Basic', 'Radioactive'], 'a', 'A pH below 7 is acidic.'],
    ['Which part of an atom has a positive charge?', ['Electron', 'Neutron', 'Proton', 'Photon'], 'c', 'Protons carry positive electric charge.'],
    ['What is the process by which liquid changes to gas?', ['Condensation', 'Freezing', 'Evaporation', 'Sublimation'], 'c', 'Evaporation is the liquid-to-gas phase change.'],
  ],
};

function title(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Deterministic offline fallback, useful for local development and demos. */
export function generateDemoQuestionSet({ topic = 'mathematics', difficulty = 'medium', count = 10 }) {
  const key = String(topic).toLowerCase();
  const source = BANK[key] || BANK.mathematics;
  const questions = Array.from({ length: count }, (_, i) => {
    const [prompt, answers, correctOptionId, explanation] = source[i % source.length];
    return {
      id: `q${i + 1}`,
      prompt,
      options: answers.map((text, j) => ({ id: ['a','b','c','d'][j], text })),
      correctOptionId,
      explanation,
    };
  });
  return { topic: title(key), difficulty, questions };
}
