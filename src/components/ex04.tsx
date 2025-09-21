import { useSelector, useDispatch } from 'react-redux';
import { addRandomNumber } from '../redux/actions/randomNumberActions';

const RandomNumber = () => {
  const numbers = useSelector((state: any) => state.randomNumbers);
  const dispatch = useDispatch();

  const handleGenerate = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    dispatch(addRandomNumber(random));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: 32 }}>
      <div style={{ fontSize: 32, minHeight: 48 }}>
        [{numbers.join(',')}]
      </div>
      <button style={{ fontSize: 20, marginTop: 16, padding: '6px 24px' }} onClick={handleGenerate}>
        Generate Random Number
      </button>
    </div>
  );
};

export default RandomNumber;