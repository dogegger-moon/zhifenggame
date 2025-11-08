import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../utils/auth';
import './Layout.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🎮 扫雷游戏
        </Link>
        
        <nav className="nav">
          {user ? (
            <>
              <Link to="/">首页</Link>
              <Link to="/game">游戏大厅</Link>
              <Link to="/profile">个人资料</Link>
              <span className="user-info">欢迎, {user.nickname || user.username}</span>
              <button onClick={handleLogout} className="logout-btn">退出</button>
            </>
          ) : (
            <>
              <Link to="/login">登录</Link>
              <Link to="/register">注册</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;