export type Level = {
  title: string;
  color: string;
  icon: "down" | "up";
  imc: number[];
  yourImc?: string;
};

export const levels: Level[] = [
  {
    title: "Magreza",
    color: "#96A3AB",
    icon: "down",
    imc: [0, 18.5],
    yourImc: "",
  },
  {
    title: "Normal",
    color: "#0EAD69",
    icon: "up",
    imc: [18.6, 24.9],
    yourImc: "",
  },
  {
    title: "Sobrepeso",
    color: "#E2B039",
    icon: "down",
    imc: [25, 30],
    yourImc: "",
  },
  {
    title: "Obesidade",
    color: "#C3423F",
    icon: "down",
    imc: [30.1, 99],
    yourImc: "",
  },
];

export const calculateImc = (height: number, weight: number) => {
  const imc = weight / (height * height);

  for (let i in levels) {
    if (imc >= levels[i].imc[0] && imc < levels[i].imc[1]) {
      levels[i].yourImc = imc.toFixed(2);
      return levels[i];
    }
  }
};
