import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../utils/auth';
import api from '../../services/api';
import './Game.css';

const GameLobby = ({ socket }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [creatingGame, setCreatingGame] = useState(false);
  const [joiningGame, setJoiningGame] = useState(false);
  const [gameIdInput, setGameIdInput] = useState('');
  const [gameForm, setGameForm] = useState({
    board_size: '4x4',
    custom_rows: 4,
    custom_cols: 4,
    mines_count: 3,
    max_clicks: 3
  });

  const handleCreateGame = async () => {
    setCreatingGame(true);
    try {
      const response = await api.post('/games', gameForm);
      const gameId = response.data.gameId;
      navigate(`/game/${gameId}`);
    } catch (error) {
      alert('创建游戏失败: ' + (error.response?.data?.message || '未知错误'));
    } finally {
      setCreatingGame(false);
    }
  };

  const handleJoinGame = async () => {
    if (!gameIdInput.trim()) {
      alert('请输入游戏ID');
      return;
    }

    setJoiningGame(true);
    try {
      const response = await api.post(`/games/${gameIdInput}/join`);
      navigate(`/game/${gameIdInput}`);
    } catch (error) {
      alert('加入游戏失败: ' + (error.response?.data?.message || '未知错误'));
    } finally {
      setJoiningGame(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setGameForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="game-lobby">
      <h1>游戏大厅</h1>
      
      <div className="lobby-actions">
        <div className="create-game-section">
          <h2>创建新游戏</h2>
          <div className="game-form">
            <div className="form-group">
              <label>棋盘大小</label>
              <select 
                name="board_size" 
                value={gameForm.board_size}
                onChange={handleFormChange}
              >
                <option value="4x4">4x4</option>
                <option value="5x5">5x5</option>
                <option value="custom">自定义</option>
              </select>
            </div>

            {gameForm.board_size === 'custom' && (
              <>
                <div className="form-group">
                  <label>行数</label>
                  <input
                    type="number"
                    name="custom_rows"
                    min="4"
                    max="10"
                    value={gameForm.custom_rows}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>列数</label>
                  <input
                    type="number"
                    name="custom_cols"
                    min="4"
                    max="10"
                    value={gameForm.custom_cols}
                    onChange={handleFormChange}
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label>地雷数量</label>
              <input
                type="number"
                name="mines_count"
                min="1"
                max={gameForm.board_size === '4x4' ? 6 : gameForm.board_size === '5x5' ? 10 : gameForm.custom_rows * gameForm.custom_cols - 1}
                value={gameForm.mines_count}
                onChange={handleFormChange}
              />
            </div>

            <div className="form-group">
              <label>初始点击次数</label>
              <input
                type="number"
                name="max_clicks"
                min="1"
                max="10"
                value={gameForm.max_clicks}
                onChange={handleFormChange}
              />
            </div>

            <button 
              onClick={handleCreateGame} 
              disabled={creatingGame}
              className="create-btn"
            >
              {creatingGame ? '创建中...' : '创建游戏'}
            </button>
          </div>
        </div>

        <div className="join-game-section">
          <h2>加入游戏</h2>
          <div className="join-form">
            <div className="form-group">
              <label>游戏ID</label>
              <input
                type="text"
                value={gameIdInput}
                onChange={(e) => setGameIdInput(e.target.value)}
                placeholder="输入游戏ID"
              />
            </div>
            <button 
              onClick={handleJoinGame} 
              disabled={joiningGame}
              className="join-btn"
            >
              {joiningGame ? '加入中...' : '加入游戏'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameLobby;