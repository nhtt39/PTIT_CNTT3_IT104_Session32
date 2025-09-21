import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const Login = () => {
  const auth = useSelector((state: any) => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (auth.registered) {
      setEmail(auth.email);
      setPassword(auth.password);
    }
  }, [auth.registered, auth.email, auth.password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Đăng nhập thành công!');
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: 320,
        margin: '32px auto',
        background: '#fff',
        border: '1px solid #eee',
        borderRadius: 6,
        padding: 24,
        textAlign: 'center',
      }}
    >
      <h2 style={{ marginBottom: 24 }}>Đăng nhập</h2>
      <input
        type="email"
        placeholder="Nhập email..."
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ width: '100%', marginBottom: 12, padding: 8, fontSize: 16 }}
        required
      />
      <input
        type="password"
        placeholder="Nhập mật khẩu..."
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ width: '100%', marginBottom: 20, padding: 8, fontSize: 16 }}
        required
      />
      <button
        type="submit"
        style={{ width: '100%', background: '#2563eb', color: '#fff', border: 'none', padding: 10, fontSize: 16, borderRadius: 4 }}
      >
        Đăng nhập
      </button>
    </form>
  );
};

export default Login;