import { useSelector, useDispatch } from 'react-redux';
import { changeCompany } from '../redux/actions/companyActions';

const ChangeState = () => {
  const company = useSelector((state: any) => state.company);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: 32 }}>
      <div style={{ fontSize: 36, fontWeight: 600, marginBottom: 16 }}>{company}</div>
      <button style={{ fontSize: 18, padding: '6px 24px' }} onClick={() => dispatch(changeCompany())}>
        Change state
      </button>
    </div>
  );
};

export default ChangeState;