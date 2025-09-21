import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../redux/actions/counterActions';

const Counter = () => {
  const counter = useSelector((state: any) => state.counter);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: 32 }}>
      <h2>Counter: {counter}</h2>
      <button onClick={() => dispatch(decrement())} style={{ marginRight: 12 }}>
        -
      </button>
      <button onClick={() => dispatch(increment())}>
        +
      </button>
    </div>
  );
};

export default Counter;