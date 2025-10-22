export interface GymLeader {
  id: string
  name: string
  title: string
  specialty: string
  badge: string
  team: string[]
  levels: number[]
  dialogue: {
    intro: string[]
    defeat: string[]
    victory: string[]
  }
  sprite: string
  reward: number
}

export interface Badge {
  id: string
  name: string
  description: string
  sprite: string
}

export const badges: Record<string, Badge> = {
  ember: {
    id: "ember",
    name: "Ember Badge",
    description: "Proof of defeating the Fire Gym Leader",
    sprite: "/ember-badge-pixel.jpg",
  },
  cascade: {
    id: "cascade",
    name: "Cascade Badge",
    description: "Proof of defeating the Water Gym Leader",
    sprite: "/cascade-badge-pixel.jpg",
  },
  thunder: {
    id: "thunder",
    name: "Thunder Badge",
    description: "Proof of defeating the Electric Gym Leader",
    sprite: "/thunder-badge-pixel.jpg",
  },
  rainbow: {
    id: "rainbow",
    name: "Rainbow Badge",
    description: "Proof of defeating the Grass Gym Leader",
    sprite: "/rainbow-badge-pixel.jpg",
  },
}

export const gymLeaders: Record<string, GymLeader> = {
  blaze: {
    id: "blaze",
    name: "Blaze",
    title: "The Scorching Trainer",
    specialty: "fire",
    badge: "ember",
    team: ["flamepup", "flamepup"],
    levels: [10, 12],
    dialogue: {
      intro: [
        "Welcome to the Fire Gym!",
        "I am Blaze, master of Fire-type monsters!",
        "Let's see if you can handle the heat!",
      ],
      defeat: ["You've extinguished my flames!", "You've earned the Ember Badge!", "Keep training and grow stronger!"],
      victory: ["Your monsters need more training!", "Come back when you're ready!"],
    },
    sprite: "/fire-gym-leader-pixel.jpg",
    reward: 1000,
  },
  marina: {
    id: "marina",
    name: "Marina",
    title: "The Tidal Force",
    specialty: "water",
    badge: "cascade",
    team: ["aquafin", "aquafin"],
    levels: [14, 16],
    dialogue: {
      intro: ["Welcome to the Water Gym!", "I'm Marina, and I flow like the ocean!", "Let's make some waves!"],
      defeat: ["You've made quite a splash!", "The Cascade Badge is yours!", "Your journey continues!"],
      victory: ["The tide wasn't in your favor today!", "Train harder and return!"],
    },
    sprite: "/water-gym-leader-pixel.jpg",
    reward: 1400,
  },
  volt: {
    id: "volt",
    name: "Volt",
    title: "The Shocking Specialist",
    specialty: "electric",
    badge: "thunder",
    team: ["sparkrat", "sparkrat", "sparkrat"],
    levels: [18, 20, 22],
    dialogue: {
      intro: [
        "Bzzt! Welcome to the Electric Gym!",
        "I'm Volt, and I'll electrify your battle!",
        "Prepare for a shocking experience!",
      ],
      defeat: ["You've short-circuited my strategy!", "Take the Thunder Badge!", "Your power is undeniable!"],
      victory: ["Not enough voltage!", "Recharge and come back stronger!"],
    },
    sprite: "/electric-gym-leader-pixel.jpg",
    reward: 1800,
  },
  flora: {
    id: "flora",
    name: "Flora",
    title: "The Nature's Guardian",
    specialty: "grass",
    badge: "rainbow",
    team: ["leafling", "leafling", "leafling"],
    levels: [24, 26, 28],
    dialogue: {
      intro: [
        "Welcome to the Grass Gym!",
        "I'm Flora, protector of nature!",
        "Let's see if you can weather this storm!",
      ],
      defeat: ["You've proven your strength!", "The Rainbow Badge is yours!", "May your journey bloom with success!"],
      victory: ["Nature prevails today!", "Grow stronger and return!"],
    },
    sprite: "/grass-gym-leader-pixel.jpg",
    reward: 2200,
  },
}
