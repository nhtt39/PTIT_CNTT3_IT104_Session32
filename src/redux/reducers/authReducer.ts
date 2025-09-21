const initialState = {
  registered: false,
  email: '',
  password: '',
};

const authReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'REGISTER':
      return {
        ...state,
        registered: true,
        email: action.payload.email,
        password: action.payload.password,
      };
    case 'LOGOUT':
      return initialState;
    default:
      return state;
  }
};

export default authReducer;