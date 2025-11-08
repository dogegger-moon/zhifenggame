import React from 'react';
import GameBoard from './GameBoard';
import './Game.css';

const Player2View = ({ game, socket, user }) => {
  const handleCellClick = (row, col) => {
    if (game.remaining_clicks <= 0) {
      alert('没有剩余点击次数了！');
      return;
    }

    socket.emit('cell-click', {
      gameId: game.id,
      playerId: user.id,
      row,
      col
    });
  };

  return (
    <div className="player-view">
      <h2>扫雷玩家视图</h2>
      
      <div className="game-info">
        <p>游戏ID: {game.id}</p>
        <p>棋盘大小: {game.board_size}</p>
        <p>地雷数量: {game.mines_count}</p>
        <p>剩余点击次数: {game.remaining_clicks}</p>
        <p>状态: {game.status === 'playing' ? '进行中' : '等待中'}</p>
      </div>

      <div className="board-container">
        <h3>扫雷棋盘</h3>
        <GameBoard
          board={game.board_data}
          revealedCells={game.revealed_cells || []}
          onCellClick={handleCellClick}
          disabled={game.remaining_clicks <= 0 || game.status !== 'playing'}
        />
      </div>

      {game.remaining_clicks <= 0 && (
        <div className="warning-message">
          没有剩余点击次数了！等待玩家1添加更多点击次数。
        </div>
      )}
    </div>
  );
};

export default Player2View;