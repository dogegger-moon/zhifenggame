import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/auth';
import api from '../services/api';
import './Profile.css';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    nickname: '',
    avatar: null
  });
  const [previewUrl, setPreviewUrl] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        nickname: user.nickname || '',
        avatar: null
      });
      if (user.avatar) {
        setPreviewUrl(user.avatar);
      }
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, avatar: file }));
      
      // 创建预览URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const submitData = new FormData();
      submitData.append('nickname', formData.nickname);
      if (formData.avatar) {
        submitData.append('avatar', formData.avatar);
      }

      const response = await api.put('/users/profile', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      updateProfile(response.data.user);
      setMessage('资料更新成功！');
    } catch (error) {
      setMessage(error.response?.data?.message || '更新失败');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div>请先登录</div>;
  }

  return (
    <div className="profile-page">
      <h1>个人资料</h1>
      
      <div className="profile-container">
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="avatar-section">
            <div className="avatar-preview">
              {previewUrl ? (
                <img src={previewUrl} alt="头像预览" />
              ) : (
                <div className="avatar-placeholder">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="avatar-upload">
              <label htmlFor="avatar-upload" className="upload-btn">
                选择头像
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label>用户名</label>
            <input type="text" value={user.username} disabled />
          </div>

          <div className="form-group">
            <label>邮箱</label>
            <input type="email" value={user.email} disabled />
          </div>

          <div className="form-group">
            <label>昵称</label>
            <input
              type="text"
              name="nickname"
              value={formData.nickname}
              onChange={handleChange}
              placeholder="请输入昵称"
            />
          </div>

          {message && (
            <div className={`message ${message.includes('成功') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? '更新中...' : '更新资料'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;