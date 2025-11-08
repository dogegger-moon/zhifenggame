import React from 'react';
import './Game.css';

const GameBoard = ({ board, revealedCells, onCellClick, disabled }) => {
  const renderCell = (row, col) => {
    const cellKey = `${row}-${col}`;
    const isRevealed = revealedCells.includes(cellKey);
    const cellValue = board[row][col];

    let displayValue = '';
    let className = 'cell';

    if (isRevealed) {
      className += ' revealed';
      if (cellValue === 'mine') {
        displayValue = '💣';
        className += ' mine';
      } else if (cellValue > 0) {
        displayValue = cellValue;
        className += ` number-${cellValue}`;
      }
    }

    return (
      <div
        key={cellKey}
        className={className}
        onClick={() => !disabled && !isRevealed && onCellClick(row, col)}
      >
        {displayValue}
      </div>
    );
  };

  return (
    <div className="game-board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {row.map((_, colIndex) => renderCell(rowIndex, colIndex))}
        </div>
      ))}
    </div>
  );
};

export default GameBoard;