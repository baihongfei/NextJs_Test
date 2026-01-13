import Cookies from 'js-cookie';

// Token 相关
export const setToken = (token: string, remember = false) => {
  if (remember) {
    Cookies.set('admin_token', token, { expires: 7 }); // 7天过期
  } else {
    Cookies.set('admin_token', token); // 会话级
  }
};

export const getToken = () => {
  return Cookies.get('admin_token');
};

export const removeToken = () => {
  Cookies.remove('admin_token');
};

// 用户信息相关
export const setUserInfo = (user: any, remember = false) => {
  const userStr = JSON.stringify(user);
  if (remember) {
    localStorage.setItem('admin_user', userStr);
  } else {
    sessionStorage.setItem('admin_user', userStr);
  }
};

export const getUserInfo = () => {
  const userStr = localStorage.getItem('admin_user') || sessionStorage.getItem('admin_user');
  return userStr ? JSON.parse(userStr) : null;
};

export const removeUserInfo = () => {
  localStorage.removeItem('admin_user');
  sessionStorage.removeItem('admin_user');
};