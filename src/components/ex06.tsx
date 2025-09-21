import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../redux/actions/themeActions';

const Ex06 = () => {
  const theme = useSelector((state: any) => state.theme);
  const dispatch = useDispatch();
  const isDark = theme === 'dark';

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
      <div
        style={{
          background: isDark ? '#000' : '#fff',
          color: isDark ? '#fff' : '#222',
          border: '1px solid #ccc',
          borderRadius: 6,
          minWidth: 300,
          minHeight: 120,
          padding: 24,
          display: 'flex',
          alignItems: 'flex-start',
        }}
      >
        <label style={{ fontSize: 18, display: 'flex', alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={isDark}
            onChange={() => dispatch(toggleTheme())}
            style={{ marginRight: 8, width: 20, height: 20 }}
          />
          {isDark ? 'Tối' : 'Sáng'}
        </label>
      </div>
    </div>
  );
};

export default Ex06;