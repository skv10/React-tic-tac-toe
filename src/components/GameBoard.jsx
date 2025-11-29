import { useState } from "react";

export default function GameBoard({ onSelectSquare, board }) {
  //   const [gameBoard, setGameBoard] = useState(initalGameBoard);

  //   function handleSelectSquare(rowIndex, cellIndex) {
  //     setGameBoard((prevGameBoard) => {
  //       const newGameBoard = [...prevGameBoard.map((row) => [...row])];
  //       newGameBoard[rowIndex][cellIndex] = activePlayerSymbol;
  //       return newGameBoard;
  //     });

  //     onSelectSquare();
  //   }

  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex} className="board-row">
          <ol>
            {row.map((playerSymbol, cellIndex) => (
              <li key={cellIndex} className="board-cell">
                <button
                  onClick={() => onSelectSquare(rowIndex, cellIndex)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
