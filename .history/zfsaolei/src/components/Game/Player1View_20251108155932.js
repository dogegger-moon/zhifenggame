import React, { useState } from 'react';
import GameBoard from './GameBoard';
import './Game.css';

const Player1View = ({ game, socket, user }) => {
  const [clicksToAdd, setClicksToAdd] = useState(1);

  const handleAddClicks = () => {
    socket.emit('add-clicks', {
      gameId: game.id,
      clicks: parseInt(clicksToAdd),
      playerId: user.id
    });
  };

  return (
    <div className="player-view">
      <h2>游戏创建者视图</h2>
      
      <div className="game-info">
        <p>游戏ID: {game.id}</p>
        <p>棋盘大小: {game.board_size}</p>
        <p>地雷数量: {game.mines_count}</p>
        <p>剩余点击次数: {game.remaining_clicks}</p>
        <p>状态: {game.status === 'playing' ? '进行中' : '等待玩家2加入'}</p>
      </div>

      <div className="clicks-control">
        <h3>为玩家2添加点击次数</h3>
        <div className="control-group">
          <input
            type="number"
            min="1"
            max="10"
            value={clicksToAdd}
            onChange={(e) => setClicksToAdd(e.target.value)}
          />
          <button onClick={handleAddClicks}>添加点击次数</button>
        </div>
      </div>

      <div className="board-container">
        <h3>游戏棋盘 (仅查看)</h3>
        <GameBoard
          board={game.board_data}
          revealedCells={game.revealed_cells || []}
          disabled={true}
        />
      </div>
    </div>
  );
};

export default Player1View;