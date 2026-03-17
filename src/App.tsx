import { useState } from "react";
import styles from "./App.module.css";
import imcImage from "./assets/imc.png";
import { GridItem } from "./components/GridItem";

import { levels, calculateImc } from "./helpers/imc";

const App = () => {
  const [heightField, setHeightField] = useState<number>(0);
  const [weightField, setWeightField] = useState<number>(0);

  const handleCalculateButton = () => {
    if (heightField > 0 && weightField > 0) {
    } else {
      alert("Digite todos os campos.");
    }
  };

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <div className={styles.leftSide}>
          <h1>Calcule o seu IMC.</h1>
          <p>
            IMC é a sigla para Índice de Massa Corpórea, parâmetro adotado pela Organização Mundial de Saúde para calcular o peso ideal de cada
            pessoa.
          </p>

          <input
            type="number"
            placeholder="Digite a sua altura em metros. Ex: 1.70"
            value={heightField > 0 ? heightField : ""}
            onChange={(e) => setHeightField(parseFloat(e.target.value))}
          />
          <input
            type="number"
            placeholder="Digite a sua peso em quilos. Ex: 75.3"
            value={weightField > 0 ? weightField : ""}
            onChange={(e) => setWeightField(parseFloat(e.target.value))}
          />
          <button onClick={handleCalculateButton}>Calcular</button>
        </div>
        <div className={styles.rightSide}>
          <div className={styles.grid}>
            {levels.map((item, key) => (
              <GridItem key={key} item={item} />
            ))}
          </div>
        </div>
      </div>
      <footer>
        <div className={styles.footerContainer}>
          <img src={imcImage} alt="" width={50} />
          <div className={styles.powered}>
            powered by <a href="https://yujiseto.github.io/">YujiSeto</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
