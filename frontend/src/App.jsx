import {useState} from "react";
import "./App.css";
function App() {
  const [prix, setPrix] = useState("");
  const [tva, setTva] = useState("");
  const [total, setTotal] = useState("");
  const calculerTotal = () => {
    const resultat = Number(prix) + (Number(prix) * Number(tva)) / 100;
    setTotal(resultat.toFixed(2));
  }
  return (
    <div className="app">
      <h1>📄 DevisPro</h1>
         
      <h2>Créer un devis</h2>
      <input placeholder="N° du devis" />
      <br /><br />

      <input type="date" />
      <br /><br />

      <input
        type="text"
        placeholder="Nom du client"
      />

      <br /><br />

      <input
        type="text"
        placeholder="Nom de la prestation"
      />

      <br /><br />

      <input
        type="number"
        placeholder="Prix (€)"
        value={prix}
        onChange={(e) => setPrix(e.target.value)}
      />
      <br /><br />
      <input
         type="number"
         placeholder="TVA  (%)"
         value={tva}
         onChange={(e) => setTva(e.target.value)}
         />
         <br /><br />

      <button onClick={calculerTotal}>
        Calculer le total
        </button>
        <p>Total TTC : {total} EUR </p>
      <br /><br />

      <button onClick={() => alert("Devis créé avec succès !")}>
        Créer le devis
        </button>
    </div>
  );
}

export default App;