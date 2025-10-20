import { useState } from 'react'
import './App.css'
import './assets/magic-card.css'

function App() {
  const [cardName, setName] = useState("");
  const [cardColor, setColor] = useState("");
  const [cardManaCost, setManaCost] = useState("");
  const [cardImage, setCardImage] = useState("");
  const [cardType, setCardType] = useState("");
  const [cardEffect, setCardEffect] = useState("");
  const [cardStrength, setCardStrength] = useState("");


  function showStasisCard() {
    setName("Stasis");
    setColor("blue");
    setManaCost("1U");
    setCardImage("https://assets.echomtg.com/magic/cards/cropped/161.hq.jpg");

    setCardType("Enchantment");
    setCardEffect("Players skip their untap step. Spend [U] during your upkeep or sacrifice Stasis");
    setCardStrength("");
  }


  function showDemonicTutorCard() {
    setName("Demonic Tutor");
    setColor("black");
    setManaCost("1B");
    setCardImage("https://scg-static.starcitygames.com/articles/2020/11/f54b4687-demonic-tutor-1536x1203.jpg");
    setCardType("Sorcery");
    setCardEffect("Tutor for a card, reshuffle your library.");
    setCardStrength("");
  }

  function showSerraAngelCard() {
    setName("Serra Angel");
    setColor("white");
    setManaCost("3WW");
    setCardImage("https://cdn11.bigcommerce.com/s-3b5vpig99v/images/stencil/500x659/products/497315/388583/SerraAngel400__30307.1573588001.jpg?c=2");
    setCardType("Creature - Angel");
    setCardEffect("Vigilance, Flying");
    setCardStrength("4/4");
  }

  return (
    <>
      <div>
        <h2>Magic Cards</h2>
        <div className={`magic-card-container color-${cardColor}`}>
          <div className="top-of-card">
            <div className="card-name">{cardName}</div>
            <div className="card-cost">{cardManaCost}</div>
          </div>
          <div className="card-portrait"><img src={`${cardImage}`}></img></div>
          <div className="card-type">{cardType}</div>
          <div className="card-description">{cardEffect}</div>
          <div className="card-strength">{cardStrength}</div>
        </div>
      </div >

      <button onClick={() => showStasisCard()}>Stasis</button>
      <button onClick={() => showDemonicTutorCard()}>Demonic Tutor</button>
      <button onClick={() => showSerraAngelCard()}>Serra Angel</button>
    </>
  )

}

export default App
