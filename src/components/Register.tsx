import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../redux/actions/authActions';

const Register = ({ onSuccess }: { onSuccess: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(register(email, password));
    onSuccess();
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
      <h2 style={{ marginBottom: 24 }}>Đăng ký</h2>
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
        Đăng ký
      </button>
    </form>
  );
};

export default Register;