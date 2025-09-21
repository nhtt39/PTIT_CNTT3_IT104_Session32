import { createStore, combineReducers } from 'redux';
import profileReducer from '../reducers/profileReducer';
import usersReducer from '../reducers/usersReducer';
import counterReducer from '../reducers/counterReducer';
import randomNumberReducer from '../reducers/randomNumberReducer';
import companyReducer from '../reducers/companyReducer';
import themeReducer from '../reducers/themeReducer';
import authReducer from '../reducers/authReducer';

const rootReducer = combineReducers({
  profile: profileReducer,
  users: usersReducer,
  counter: counterReducer,
  randomNumbers: randomNumberReducer,
  company: companyReducer,
  theme: themeReducer,
  auth: authReducer,
});

const store = createStore(rootReducer);

export default store;