/*
  GAME CONTENT, V3 (Christmas Eve at Filoli)
  ------------------------------------------
  Same format as content-v2.js. Four levels, each told across two rooms of the
  Filoli mansion in Woodside. The rooms run in one continuous walk through the
  house: the last room of each level leads into the first room of the next.
  Each level has a first room (2 clues) and a second room (3 clues, ending in
  the lock or key). The five clues are solved in the order listed in
  `solveOrder`, which weaves back and forth between the two rooms. Every clue
  after the first has a {{name}} placeholder that shows as ??? until the player
  places the matching clue card (see `reveal.card`).

  Level 1 and 3 and 4 have a code. Level 2 is a key hunt (no visible code).
*/

const LEVEL_META_V3 = [
  { key: "regular", label: "Level 1", story: "The Locked Front Door" },
  { key: "ap1", label: "Level 2", story: "The Missing Key" },
  { key: "apc", label: "Level 3", story: "The Grand Staircase" },
  { key: "ib", label: "Level 4", story: "Christmas Morning" },
];

const LEVELS_V3 = {
  // ---------------------------------------------------------------
  // Level 1: one-step algebra. Code 19171 (the year on the rug, then Level 1).
  regular: {
    title: "Physics Explorer V3, Level 1",
    storyTitle: "The Locked Front Door",
    intro:
      "It's Christmas Eve at Filoli, and you lingered a little too long on the holiday tour. The giant " +
      "front door just thudded shut behind you, and the inner doors locked with it. A keypad by the " +
      "reception room wants a code. The clues are split between the entrance and the reception room, " +
      "and each one needs a piece from the other, so you'll be walking back and forth to solve them in order.",
    winTitle: "The doors unlock!",
    winText: "The keypad chimes like a sleigh bell and the doors swing open. The rest of the mansion is waiting.",
    collect: { chip: "Keypad digit" },
    solveOrder: ["cc1", "cc3", "cc2", "cc4", "cc5"],
    rooms: [
      {
        id: "hallway",
        title: "Room 1: The Entrance Rotunda",
        icon: "🎄",
        intro: "Six snowy trees line the round walls, and the old Filoli key is woven into the green rug.",
        puzzles: [
          {
            id: "cc1",
            type: "numeric",
            prompt:
              "A 2.5 kg glass ornament slips off one of the snowy trees and is moving at 4 m/s. Find its momentum, in kg·m/s.",
            answer: 10,
            hint: "Heavier and faster both count toward it. Combine them the simplest way two numbers can be combined.",
            contribution: "1",
            reveal: {
              text: "A tag tied to the tree reads: \"poinsettia pot 12 kg\".",
              card: { name: "mass", value: "12", label: "12 kg" },
            },
          },
          {
            id: "cc2",
            type: "numeric",
            prompt:
              "A wind-up toy sleigh zooms in circles around the Filoli key on the green rug at a steady 4 m/s for {{time}} s. Find the distance it covers, in meters.",
            answer: 20,
            hint: "Distance is just speed multiplied by how long it kept going.",
            contribution: "1",
            reveal: {
              text: "Stamped on the bottom of the sleigh: \"push 30 N\".",
              card: { name: "force", value: "30", label: "30 N" },
            },
          },
        ],
      },
      {
        id: "room",
        title: "Room 2: The Reception Room",
        icon: "🎁",
        intro: "A huge tree glitters by the tapestry, a white poinsettia sits in a blue and white pot, and the fireplace is wrapped in garland. The keypad is by the far door.",
        puzzles: [
          {
            id: "cc3",
            type: "numeric",
            prompt:
              "The blue and white poinsettia pot has a mass of {{mass}} kg. Find its weight, in Newtons. (use g = 9.8 m/s²)",
            answer: 117.6,
            hint: "Everything with mass gets pulled the same way here. The pull just scales with how much there is.",
            contribution: "9",
            reveal: {
              text: "Tucked under the pot: \"5 s\".",
              card: { name: "time", value: "5", label: "5 s" },
            },
          },
          {
            id: "cc4",
            type: "numeric",
            prompt:
              "You nudge a gift box out from under the big Christmas tree with a push of {{force}} N that lasts 0.6 s. Find the impulse, in N·s.",
            answer: 18,
            hint: "A push held for a stretch of time adds up to more than the push alone.",
            contribution: "7",
            reveal: {
              text: "Written on the gift box: \"3 m/s\".",
              card: { name: "speed", value: "3", label: "3 m/s" },
            },
          },
          {
            id: "cc5",
            type: "numeric",
            prompt:
              "An 8.0 kg log rolls off the fire grate in the fireplace at {{speed}} m/s. Find its kinetic energy, in Joules.",
            answer: 36,
            hint: "Motion energy grows with mass, and it grows even faster with speed.",
            contribution: "1",
            reveal: {
              text: "The keypad lights up. All five digits are ready, try the lock!",
            },
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  // Level 2: multi-concept algebra. A key hunt, so no code is shown.
  ap1: {
    title: "Physics Explorer V3, Level 2",
    storyTitle: "The Missing Key",
    intro:
      "The holiday dinner is set, but the door out of the piano room is locked and the key is gone. " +
      "Rumor says it's hidden somewhere near the old wooden dresser. The clues are split between the " +
      "dining room and the piano room, and each one needs a piece from the other. Work out which is " +
      "which, then find the key!",
    winTitle: "You found the key!",
    winText: "The key turns, the door creaks open, and the warm glow of the library is just ahead.",
    collect: null,
    solveOrder: ["gg1", "gg3", "gg2", "gg4", "gg5"],
    rooms: [
      {
        id: "hallway",
        title: "Room 1: The Dining Room",
        icon: "🍽️",
        intro: "Wood panels glow in the firelight. The table is set with white flowers, and tall glass doors look out on a frosty garden.",
        puzzles: [
          {
            id: "gg1",
            type: "numeric",
            prompt:
              "The spring latch on the tall garden doors has a spring constant of 400 N/m and is stretched 0.15 m. Find the force it pulls with, in Newtons.",
            answer: 60,
            hint: "A stretched spring pulls back harder the farther you stretch it, and a stiffer spring pulls back harder too.",
            contribution: "H",
            reveal: {
              text: "Frosted onto the glass: \"gift pile 0.9 m\".",
              card: { name: "height", value: "0.9", label: "0.9 m" },
            },
          },
          {
            id: "gg2",
            type: "numeric",
            prompt:
              "A 2.0 kg toy train runs around the long dining table on a curved track of radius {{radius}} m at 3.0 m/s. Find the centripetal force on it, in Newtons.",
            answer: 12,
            hint: "A tighter curve at the same speed needs more inward force. Speed counts double.",
            contribution: "L",
            reveal: {
              text: "Painted on the train's coal car: \"lift 12 N\".",
              card: { name: "force", value: "12", label: "12 N" },
            },
          },
        ],
      },
      {
        id: "room",
        title: "Room 2: The Piano Room",
        icon: "🎹",
        intro: "Two crystal chandeliers, a grand piano, pink sofas by the fire, and a flower-covered tree with gifts and candles at its feet.",
        puzzles: [
          {
            id: "gg3",
            type: "numeric",
            prompt:
              "A small wrapped present tumbles off the top of the gift pile under the tree, {{height}} m above the floor. Find its speed just before it lands, in m/s. (use g = 9.8 m/s²)",
            answer: 4.2,
            hint: "Energy lost in height becomes energy of motion. The mass cancels out.",
            contribution: "O",
            reveal: {
              text: "The gift tag on the present says: \"curve radius 1.5 m\".",
              card: { name: "radius", value: "1.5", label: "1.5 m" },
            },
          },
          {
            id: "gg4",
            type: "numeric",
            prompt:
              "You lift the piano lid by pushing up with {{force}} N, 0.5 m from the hinge, at a right angle. Find the torque, in N·m.",
            answer: 6,
            hint: "A twist depends on how hard you push and how far from the pivot you push.",
            contribution: "L",
            reveal: {
              text: "Penciled inside the lid: \"sound wavelength 0.75 m\".",
              card: { name: "wavelength", value: "0.75", label: "0.75 m" },
            },
          },
          {
            id: "gg5",
            type: "numeric",
            prompt:
              "You tap a crystal on the chandelier and it rings at 440 Hz. The sound wave has a wavelength of {{wavelength}} m in the air. Find the speed of sound in the room, in m/s.",
            answer: 330,
            hint: "A wave covers one wavelength every cycle, and it repeats that many times each second.",
            contribution: "Y",
            reveal: {
              text: "The crystal chimes, and something glints by the old dresser. The key!",
            },
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  // Level 3: calculus. Code 12253 (Christmas Day, then Level 3).
  apc: {
    title: "Physics Explorer V3, Level 3",
    storyTitle: "The Grand Staircase",
    intro:
      "The library leads to the grand staircase, but the hallway door at the bottom of the stairs has " +
      "a brass keypad. The numbers you need are split between the library and the staircase hall, and " +
      "each one needs a piece from the other. Walk back and forth, solve them in order, and get through " +
      "before the clock strikes midnight.",
    winTitle: "Midnight, and you made it!",
    winText: "The clock strikes twelve, the keypad clicks, and the door to the game room swings open.",
    collect: { chip: "Keypad digit" },
    solveOrder: ["qk1", "qk3", "qk2", "qk4", "qk5"],
    rooms: [
      {
        id: "hallway",
        title: "Room 1: The Library",
        icon: "📚",
        intro: "Shelves of old books wrapped in holly, a big reading desk, plush red armchairs, and a Christmas tree made entirely of stacked books.",
        puzzles: [
          {
            id: "qk1",
            type: "numeric",
            prompt:
              "The book tree sits on a turntable that starts to spin. Its angle is θ(t) = 0.5t³ − 2t radians. Find its angular velocity at t = 2 s, in rad/s.",
            answer: 4,
            hint: "Angular velocity is how fast the angle is changing. Take the derivative first, then plug in the time.",
            contribution: "1",
            reveal: {
              text: "A bookmark falls out of the top book: \"spring stretch 0.3 m\".",
              card: { name: "stretch", value: "0.3", label: "0.3 m" },
            },
          },
          {
            id: "qk2",
            type: "numeric",
            prompt:
              "A heavy book slides across the reading desk with velocity v(t) = {{coef}}t² − 4t m/s. Find its displacement from t = 0 to t = 2 s, in meters.",
            answer: 8,
            hint: "Displacement is the area under the velocity curve, so integrate it from 0 to 2.",
            contribution: "2",
            reveal: {
              text: "Inside the book's cover: \"rate 3 N/s\".",
              card: { name: "rate", value: "3", label: "3 N/s" },
            },
          },
          {
            id: "qk5",
            type: "numeric",
            prompt:
              "The {{mass}} kg red armchair sits on little wheels. You push it from rest and it speeds up with acceleration a(t) = 6t m/s². Find its kinetic energy at t = 1 s, in Joules.",
            answer: 90,
            hint: "Integrate the acceleration to get velocity, then use that speed for the kinetic energy.",
            contribution: "3",
            reveal: {
              text: "The armchair rolls aside and a brass plate under it reads \"3\". All five digits are ready. Head to the keypad by the stairs!",
            },
          },
        ],
      },
      {
        id: "room",
        title: "Room 2: The Grand Staircase",
        icon: "✨",
        intro: "Gold garland spills down the banister, a big painted chest sits by the wall, and a brass keypad waits on the white door.",
        puzzles: [
          {
            id: "qk3",
            type: "numeric",
            prompt:
              "The lid of the big painted chest is held shut by a spring with force F(x) = 200x N. Find the work done stretching it from x = 0 to x = {{stretch}} m, in Joules.",
            answer: 9,
            hint: "Work is the area under the force curve. The force grows as you stretch, so integrate it.",
            contribution: "2",
            reveal: {
              text: "Carved inside the chest lid: \"coefficient 6\".",
              card: { name: "coef", value: "6", label: "6" },
            },
          },
          {
            id: "qk4",
            type: "numeric",
            prompt:
              "A winter draft from the tall window pushes on the gold garland with F(t) = {{rate}}t N, from t = 0 to t = 4 s. Find the impulse delivered, in N·s.",
            answer: 24,
            hint: "Impulse is the area under the force-time curve. Integrate the force over the time.",
            contribution: "5",
            reveal: {
              text: "A gift tag flutters down from the garland: \"armchair 20 kg\".",
              card: { name: "mass", value: "20", label: "20 kg" },
            },
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  // Level 4: multi-part, 3 significant figures. Code NOEL!.
  ib: {
    title: "Physics Explorer V3, Level 4",
    storyTitle: "Christmas Morning",
    intro:
      "Almost there. The game room leads into the study, where the last locked door stands between you " +
      "and Christmas morning. The housekeeper left a checklist of holiday checks before the lock will " +
      "open. The steps bounce between the game room and the study, since each one gives you a number " +
      "the next step needs. Finish the checklist and open the door by sunrise!",
    winTitle: "Merry Christmas!",
    winText: "The door opens onto the bright winter garden as the sun comes up. You escaped Filoli on Christmas morning.",
    collect: { chip: "Door character" },
    solveOrder: ["ex1", "ex3", "ex2", "ex4", "ex5"],
    rooms: [
      {
        id: "hallway",
        title: "Room 1: The Game Room",
        icon: "🎱",
        intro: "A green billiard table under a small chandelier, a stained glass lamp, a bronze panther, and a tree heavy with red ribbon.",
        puzzles: [
          {
            id: "ex1",
            type: "multipart",
            prompt:
              "Light from the stained glass lamp passes from air (n = 1.00) into a piece of its glass (n = 1.50) at 40° to the normal. Use c = 3.00×10⁸ m/s. (Give answers to 3 significant figures.)",
            parts: [
              { label: "Angle of refraction in the glass (degrees)", type: "numeric", answer: 25.4 },
              { label: "Speed of light in the glass (×10⁸ m/s)", type: "numeric", answer: 2 },
              { label: "Critical angle for glass to air (degrees)", type: "numeric", answer: 41.8 },
            ],
            hint: "Light bends toward the normal when it slows down in glass. The critical angle is where the bent ray would run exactly along the surface.",
            contribution: "N",
            reveal: {
              text: "Etched on the lamp's base: \"light string 12 Ω\".",
              card: { name: "resistance", value: "12", label: "12 Ω" },
            },
          },
          {
            id: "ex2",
            type: "multipart",
            prompt:
              "The chandelier over the billiard table hangs on a chain {{length}} m long and swings gently. Use g = 9.8 m/s². (Give answers to 3 significant figures.)",
            parts: [
              { label: "Period (s)", type: "numeric", answer: 3.17 },
              { label: "Frequency (Hz)", type: "numeric", answer: 0.315 },
              { label: "Max speed if released from 10° (m/s)", type: "numeric", answer: 0.863 },
            ],
            hint: "For small swings, the period depends only on the length and gravity. The top speed comes from the height it drops through on the way down.",
            contribution: "E",
            reveal: {
              text: "A note on the billiard table: \"toy top 0.50 kg\".",
              card: { name: "mass", value: "0.50", label: "0.50 kg" },
            },
          },
        ],
      },
      {
        id: "room",
        title: "Room 2: The Study",
        icon: "🧦",
        intro: "Presents are torn open by the fireplace, a stocking hangs from the mantel, and snow glows in the tall windows behind the tree.",
        puzzles: [
          {
            id: "ex3",
            type: "multipart",
            prompt:
              "The study's tree lights are two strings wired in parallel on a 12 V supply: a {{resistance}} Ω string and a 6.0 Ω string. (Give answers to 3 significant figures.)",
            parts: [
              { label: "Equivalent resistance (Ω)", type: "numeric", answer: 4 },
              { label: "Total current (A)", type: "numeric", answer: 3 },
              { label: "Total power (W)", type: "numeric", answer: 36 },
            ],
            hint: "In parallel, the strings share the voltage, and adding a path makes the whole thing easier for current to flow through. Power is voltage times current.",
            contribution: "O",
            reveal: {
              text: "A tag on the tree's plug: \"chain length 2.5 m\".",
              card: { name: "length", value: "2.5", label: "2.5 m" },
            },
          },
          {
            id: "ex4",
            type: "multipart",
            prompt:
              "A toy top from the opened presents is a solid disk of mass {{mass}} kg and radius 0.12 m, spinning at 20 rad/s. (Give answers to 3 significant figures.)",
            parts: [
              { label: "Moment of inertia (kg·m²)", type: "numeric", answer: 0.0036 },
              { label: "Angular momentum (kg·m²/s)", type: "numeric", answer: 0.072 },
              { label: "Rotational kinetic energy (J)", type: "numeric", answer: 0.72 },
            ],
            hint: "A solid disk spins as if half its mass were out at the rim. Angular momentum and rotational energy both come from that, plus the spin rate.",
            contribution: "L",
            reveal: {
              text: "Painted on the top: \"whistle 425 Hz\".",
              card: { name: "freq", value: "425", label: "425 Hz" },
            },
          },
          {
            id: "ex5",
            type: "multipart",
            prompt:
              "The toy whistle in the stocking is a tube closed at one end that plays {{freq}} Hz. The speed of sound is 340 m/s. (Give answers to 3 significant figures.)",
            parts: [
              { label: "Wavelength (m)", type: "numeric", answer: 0.8 },
              { label: "Shortest tube length that resonates (m)", type: "numeric", answer: 0.2 },
              { label: "Next shortest tube length that resonates (m)", type: "numeric", answer: 0.6 },
            ],
            hint: "A tube closed at one end fits a quarter of a wave at its shortest resonance, and each next one adds half a wave.",
            contribution: "!",
            reveal: {
              text: "The whistle shrieks, and the lock on the study door rattles loose. Every step on the checklist is done. Enter the code!",
            },
          },
        ],
      },
    ],
  },
};

// Equations shown as glowing notes when the player turns on "Extra clues".
// Keyed by puzzle id. `_0` and `_{out}` make subscripts.
const EQUATIONS_V3 = {
  cc1: ["p = mv"],
  cc2: ["d = vt"],
  cc3: ["W = mg"],
  cc4: ["J = FΔt"],
  cc5: ["KE = ½mv²"],
  gg1: ["F = kx"],
  gg2: ["F = mv² / r"],
  gg3: ["v = √(2gh)"],
  gg4: ["τ = Fr"],
  gg5: ["v = fλ"],
  qk1: ["ω = dθ/dt"],
  qk2: ["Δx = ∫v dt"],
  qk3: ["W = ∫F dx"],
  qk4: ["J = ∫F dt"],
  qk5: ["v = ∫a dt", "KE = ½mv²"],
  ex1: ["n_1 sinθ_1 = n_2 sinθ_2", "v = c / n", "sinθ_c = n_2 / n_1"],
  ex2: ["T = 2π√(L/g)", "f = 1 / T", "v = √(2gL(1 − cosθ))"],
  ex3: ["1/R = 1/R_1 + 1/R_2", "I = V / R", "P = VI"],
  ex4: ["I = ½mr²", "L = Iω", "KE = ½Iω²"],
  ex5: ["λ = v / f", "L = λ / 4", "L = 3λ / 4"],
};

Object.values(LEVELS_V3).forEach((level) => {
  level.rooms.forEach((room) => {
    room.puzzles.forEach((p) => {
      p.equations = EQUATIONS_V3[p.id] || [];
    });
  });
});

// Auto-built from `solveOrder`, in that order (not array position). Don't edit directly.
Object.values(LEVELS_V3).forEach((level) => {
  const byId = {};
  level.rooms.forEach((room) => room.puzzles.forEach((p) => (byId[p.id] = p)));
  level.finalCode = level.solveOrder.map((id) => byId[id].contribution).join("");
});
