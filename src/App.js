import { useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default function Board() {
  const turnLimit = 6;

  const [winner, setWinner] = useState(null);

  const [squares, setSquares] = useState(Array(9).fill(null));
  const [roundCounter, setRoundCounter] = useState(0);

  function handleResetBoard() {
    setWinner(null);
    setSquares(Array(9).fill(null));
    setRoundCounter(0);
  }

  function handleSquareClick(i) {
    const winner = calculateWinner(squares);

    if (winner) {
      setWinner(winner);
    }

    console.log(`current board`, {
      winner,
      squares,
      roundCounter,
    })

    if (
      null === squares[i]
      && null === winner
      && isRemainingTurns({ currentTurn: roundCounter, limit: turnLimit})
    ) {
      setRoundCounter(roundCounter + 1);

      const nextSquares = squares.slice();
      nextSquares[i] = getSquareIcon(roundCounter);
      setSquares(nextSquares);
    }
  }

  return (
    <>
      <div>
        <button onClick={handleResetBoard}>Reset Board</button>
      </div>
      <div>
        <p>Winner is : {winner}</p>
      </div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleSquareClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleSquareClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleSquareClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleSquareClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleSquareClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleSquareClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleSquareClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleSquareClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleSquareClick(8)} />
      </div>
    </>
  );
}


const isRemainingTurns = ({ currentTurn, limit }) => {
  return currentTurn < limit;
}

const getSquareIcon = (round) => (round % 2 === 0) ? "X" : "O";

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}