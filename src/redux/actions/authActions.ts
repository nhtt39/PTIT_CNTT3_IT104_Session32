export const register = (email: string, password: string) => ({
  type: 'REGISTER',
  payload: { email, password },
});

export const logout = () => ({ type: 'LOGOUT' });