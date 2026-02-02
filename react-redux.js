import { createContext, useContext, useEffect, useState } from 'react';

const StoreContext = createContext();

export function Provider({ store, children }) {
  const [state, setState] = useState(store.getState());
  useEffect(() => {
    store.subscribe(() => {
      setState(store.getState());
    });
  }, []);

  return (
    <StoreContext.Provider value={{ state, dispatch: store.dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useDispatch = () => {
  return useContext(StoreContext).dispatch;
};

export const useSelector = (selector) => {
  return selector(useContext(StoreContext).state);
};
