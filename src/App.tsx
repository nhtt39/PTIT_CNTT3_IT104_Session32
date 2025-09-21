import { useSelector } from 'react-redux';
import Register from './components/Register';
import Login from './components/Login';
import React from 'react';
import Profile from './components/ex01';
import ListUser from './components/ex02';
import Counter from './components/ex03';
import RandomNumber from './components/ex04';
import ChangeState from './components/ex05';
import Ex06 from './components/ex06';

function App() {
  const registered = useSelector((state: any) => state.auth.registered);
  const [showLogin, setShowLogin] = React.useState(false);

  React.useEffect(() => {
    if (registered) setShowLogin(true);
  }, [registered]);

  return (
    <>
      {!showLogin ? (
        <Register onSuccess={() => setShowLogin(true)} />
      ) : (
        <Login />
      )}
      <div style={{ margin: '48px 0' }} />
      <Profile />
      <hr style={{ margin: '2px 0' }} />
      <ListUser />
      <hr style={{ margin: '32px 0' }} />
      <Counter />
      <hr style={{ margin: '32px 0' }} />
      <RandomNumber />
      <hr style={{ margin: '32px 0' }} />
      <ChangeState />
      <hr style={{ margin: '32px 0' }} />
      <Ex06 />
    </>
  );
}

export default App;