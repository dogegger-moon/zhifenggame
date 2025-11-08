import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import './Game.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="hero-section">
        <h1>欢迎来到双人扫雷游戏</h1>
        <p>与朋友一起体验经典的扫雷游戏，一人布置地雷，一人扫雷，考验默契与策略！</p>
        
        {user ? (
          <div className="user-actions">
            <Link to="/game" className="cta-button">开始游戏</Link>
            <Link to="/profile" className="secondary-button">个人资料</Link>
          </div>
        ) : (
          <div className="guest-actions">
            <Link to="/register" className="cta-button">立即注册</Link>
            <Link to="/login" className="secondary-button">登录</Link>
          </div>
        )}
      </div>

      <div className="features-section">
        <h2>游戏特色</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🎮 双人协作</h3>
            <p>一人布置地雷，一人扫雷，体验独特的合作模式</p>
          </div>
          <div className="feature-card">
            <h3>⚡ 实时同步</h3>
            <p>基于WebSocket的实时游戏同步，操作即时响应</p>
          </div>
          <div className="feature-card">
            <h3>📱 响应式设计</h3>
            <p>支持各种设备，电脑、平板、手机都能畅玩</p>
          </div>
          <div className="feature-card">
            <h3>🏆 成就系统</h3>
            <p>记录游戏成绩，与好友一较高下</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;