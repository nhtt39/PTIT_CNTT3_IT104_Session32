const initialState = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';

const themeReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      const newTheme = state === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    default:
      return state;
  }
};

export default themeReducer;