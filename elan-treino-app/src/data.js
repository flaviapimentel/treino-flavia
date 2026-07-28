export const WORKOUTS = {
  "Upper A": {
    accent: "#9A86B8",
    icon: "↟",
    subtitle: "Costas · Bíceps · Core",
    exercises: [
      { name: "Puxada Alta", detail: "Pegada pronada", sets: 4, reps: "8–10", startWeight: 32 },
      { name: "Remada Curvada com Barra", detail: "Controle do tronco", sets: 4, reps: "8–10", startWeight: 25 },
      { name: "Remada Isolateral", detail: "Máquina", sets: 3, reps: "10–12", startWeight: 22 },
      { name: "Pullover na Polia", detail: "Amplitude confortável", sets: 3, reps: "12–15", startWeight: 15 },
      { name: "Rosca Direta", detail: "Barra W", sets: 3, reps: "10–12", startWeight: 15 },
      { name: "Rosca Martelo Alternada", detail: "Halteres", sets: 3, reps: "10–12", startWeight: 7 },
      { name: "Prancha Frontal", detail: "Core", sets: 3, reps: "40 s", startWeight: "" }
    ]
  },
  "Lower A": {
    accent: "#C9899F",
    icon: "◇",
    subtitle: "Quadríceps · Posterior · Panturrilha",
    exercises: [
      { name: "Agachamento com Barra", detail: "Movimento principal", sets: 4, reps: "6–8", startWeight: 32 },
      { name: "Leg Press 45°", detail: "Pés confortáveis", sets: 4, reps: "10–12", startWeight: 65 },
      { name: "Cadeira Extensora", detail: "Contração no topo", sets: 3, reps: "10–12", startWeight: 35 },
      { name: "Mesa Flexora", detail: "Controle excêntrico", sets: 3, reps: "10–12", startWeight: 38 },
      { name: "Stiff", detail: "Posterior e glúteos", sets: 3, reps: "10–12", startWeight: 30 },
      { name: "Panturrilha na Máquina", detail: "Amplitude completa", sets: 4, reps: "12–15", startWeight: 65 },
      { name: "Elevação de Joelho", detail: "Barra", sets: 3, reps: "15", startWeight: "" }
    ]
  },
  "Upper B": {
    accent: "#8A4961",
    icon: "✦",
    subtitle: "Peito · Ombros · Tríceps · Core",
    exercises: [
      { name: "Supino Inclinado", detail: "Halteres", sets: 4, reps: "8–10", startWeight: 10 },
      { name: "Supino Reto", detail: "Halteres", sets: 3, reps: "10–12", startWeight: 10 },
      { name: "Crucifixo Inclinado", detail: "Halteres", sets: 3, reps: "12–15", startWeight: 6 },
      { name: "Desenvolvimento", detail: "Halteres", sets: 4, reps: "10–12", startWeight: 9 },
      { name: "Elevação Lateral", detail: "Halteres", sets: 4, reps: "12–15", startWeight: 5 },
      { name: "Tríceps na Polia", detail: "Corda", sets: 3, reps: "12–15", startWeight: 9 },
      { name: "Tríceps Testa", detail: "Halteres", sets: 3, reps: "10–12", startWeight: 6 },
      { name: "Abdominal na Polia", detail: "Contração", sets: 3, reps: "15–20", startWeight: 12 }
    ]
  },
  "Lower B": {
    accent: "#809D8B",
    icon: "◌",
    subtitle: "Glúteos · Posterior · Panturrilha",
    exercises: [
      { name: "Hip Thrust", detail: "Barra", sets: 4, reps: "8–10", startWeight: 65 },
      { name: "Deadlift Romeno", detail: "Barra", sets: 4, reps: "8–10", startWeight: 35 },
      { name: "Glúteo Coice", detail: "Máquina", sets: 3, reps: "10–12", startWeight: 9 },
      { name: "Cadeira Abdutora", detail: "Controle e pausa", sets: 3, reps: "12–15", startWeight: 47 },
      { name: "Afundo", detail: "Halteres", sets: 3, reps: "10 cada", startWeight: 10 },
      { name: "Panturrilha Unilateral", detail: "Escada", sets: 3, reps: "15–20", startWeight: "" },
      { name: "Abdominal Comum", detail: "Solo", sets: 3, reps: "20", startWeight: "" }
    ]
  }
};

export const INITIAL_GOALS = [
  { id: "g1", label: "Hip Thrust", current: 65, target: 80, unit: "kg" },
  { id: "g2", label: "Agachamento", current: 32, target: 40, unit: "kg" },
  { id: "g3", label: "Peso corporal", current: 49.7, target: 50.5, unit: "kg" }
];
