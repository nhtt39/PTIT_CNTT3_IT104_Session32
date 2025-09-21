const initialState = 'Rikkei Academy';

const companyReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'CHANGE_COMPANY':
      return 'RikkeiSoft';
    default:
      return state;
  }
};

export default companyReducer;