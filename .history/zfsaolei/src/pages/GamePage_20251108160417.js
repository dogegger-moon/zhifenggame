import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import { connectSocket, getSocket, disconnectSocket } from '../services/socket';
import GameLobby from '../components/Game/GameLobby';
import Player1View from '../components/Game/Player1View';
import Player2View from '../components/Game/Player2View';
import api from '../services/api';
import './Game.css';

const GamePage = () => {
  const { gameId } = useParams();
  const { user } = useAuth();
  const [game, setGame] = useState(null);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      const newSocket = connectSocket(localStorage.getItem('token'));
      setSocket(newSocket);

      // 监听游戏更新
      newSocket.on('game-update', (updatedGame) => {
        setGame(updatedGame);
      });

      newSocket.on('clicks-updated', (updatedGame) => {
        setGame(updatedGame);
      });

      newSocket.on('game-error', (errorData) => {
        setError(errorData.message);
      });

      return () => {
        newSocket.off('game-update');
        newSocket.off('clicks-updated');
        newSocket.off('game-error');
        disconnectSocket();
      };
    }
  }, [user]);

  useEffect(() => {
    const fetchGame = async () => {
      if (gameId) {
        try {
          const response = await api.get(`/games/${gameId}`);
          setGame(response.data.game);
          
          // 加入游戏房间
          if (socket) {
            socket.emit('join-game', gameId);
          }
        } catch (err) {
          setError('获取游戏信息失败');
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchGame();
  }, [gameId, socket]);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // 如果没有游戏ID，显示游戏大厅
  if (!gameId) {
    return <GameLobby socket={socket} />;
  }

  // 如果游戏不存在
  if (!game) {
    return <div className="error">游戏不存在</div>;
  }

  // 判断当前用户是玩家1还是玩家2
  const isPlayer1 = user.id === game.player1_id;
  const isPlayer2 = user.id === game.player2_id;

  return (
    <div className="game-page">
      {isPlayer1 && (
        <Player1View game={game} socket={socket} user={user} />
      )}
      {isPlayer2 && (
        <Player2View game={game} socket={socket} user={user} />
      )}
      {!isPlayer1 && !isPlayer2 && (
        <div className="spectator-view">
          <h2>观战模式</h2>
          <p>您正在观看这场游戏</p>
          {/* 可以添加观战相关的组件 */}
        </div>
      )}
    </div>
  );
};

export default GamePage;