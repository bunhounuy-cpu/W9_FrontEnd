import React, { useState } from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}



function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  const [playerHP, setPlayerHP] = useState(100);
  const [monsterHP, setMonsterHP] = useState(100);
  const [specialAttackCooldown, setSpecialAttackCooldown] = useState(0);
  const [logs, setLogs] = useState([]);

  const isSpecialAvailable = specialAttackCooldown === 3;
  const isGameOver = playerHP <= 0 || monsterHP <= 0;

  let result = "";
  if (playerHP <= 0) result = "Monster has won!";
  else if (monsterHP <= 0) result = "Player has won!";
  // ----------------------------------------------------------------------------------------------------------


  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  const handleAttack = () => {
    if (isGameOver) return;

    const playerDmg = getRandomValue(5, 12);
    const monsterDmg = getRandomValue(8, 15);

    setMonsterHP((prev) => Math.max(0, prev - playerDmg));
    setPlayerHP((prev) => Math.max(0, prev - monsterDmg));
    setSpecialAttackCooldown((prev) => prev + 1);

    setLogs((prev) => [
      createLogAttack(true, playerDmg),
      createLogAttack(false, monsterDmg),
      ...prev,
    ]);
  };

  const handleSpecialAttack = () => {
    if (!isSpecialAvailable || isGameOver) return;

    const playerDmg = getRandomValue(8, 12);
    const monsterDmg = getRandomValue(8, 15);

    setMonsterHP((prev) => Math.max(0, prev - playerDmg));
    setPlayerHP((prev) => Math.max(0, prev - monsterDmg));
    setSpecialAttackCooldown(0);

    setLogs((prev) => [
      createLogAttack(true, playerDmg),
      createLogAttack(false, monsterDmg),
      ...prev,
    ]);
  };

  const handleHeal = () => {
    if (isGameOver) return;

    const healValue = getRandomValue(8, 12);
    const monsterDmg = getRandomValue(8, 15);

    setPlayerHP((prev) => {
      const healed = Math.min(100, prev + healValue);
      return Math.max(0, healed - monsterDmg);
    });

    setSpecialAttackCooldown((prev) => prev + 1);

    setLogs((prev) => [
      createLogHeal(healValue),
      createLogAttack(false, monsterDmg),
      ...prev,
    ]);
  };

  const handleKillYourSelf = () => {
    setPlayerHP(0);
    setLogs((prev) => [
      { isPlayer: true, text: " surrendered!", isDamage: true },
      ...prev,
    ]);
  };

  const handleRestart = () => {
    setPlayerHP(100);
    setMonsterHP(100);
    setSpecialAttackCooldown(0);
    setLogs([]);
  };
  // ----------------------------------------------------------------------------------------------------------


  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  function PlayerCard({ name, health }) {
    return (
      <section className="container">
        <h2 >{name} Health</h2>
        <div className="healthbar">
          <div
            className="healthbar__value"
            style={{ width: `${health}%` }}
          ></div>
        </div>
      </section>
    );
  }

  function GameOver({ result, restartGame }) {
    return (
      <section className="container">
        <h2>Game Over!</h2>
        <h4>{result}</h4>
        <button onClick={restartGame}>Start New Game</button>
      </section>
    );
  }

  function BattleLog({ logs }) {
    return (
      <section id="log" className="container">
        <h2>Battle Log</h2>
        <ul>
          {logs.map((log, index) => (
            <li key={index}>
              <span className={log.isPlayer ? "log--player" : "log--monster"}>
                {log.isPlayer ? "Player" : "Monster"}
              </span>
              <span className={log.isDamage ? "log--damage" : "log--heal"}>
                {log.text}
              </span>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  // ----------------------------------------------------------------------------------------------------------


  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <div className="health-row">
        <PlayerCard name="Your" health={playerHP} />
        <PlayerCard name="Monster" health={monsterHP} />
      </div>

      {isGameOver ? (
        <GameOver result={result} restartGame={handleRestart} />
      ) : (
        <section id="controls" className="container">
          <button onClick={handleAttack}>ATTACK</button>

          <button
            disabled={!isSpecialAvailable}
            onClick={handleSpecialAttack}
          >
            SPECIAL!                
          </button>

          <button onClick={handleHeal}>HEAL</button>

          <button onClick={handleKillYourSelf}>KILL YOURSELF</button>
        </section>
      )}

      <BattleLog logs={logs} />
    </>
    );
  }

export default Game;
