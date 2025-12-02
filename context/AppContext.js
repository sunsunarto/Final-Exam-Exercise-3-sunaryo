import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); 
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userName, setUserName] = useState('Sunaryo');
  const [selectedDepartment, setSelectedDepartment] = useState('all'); 

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      isLoggedIn,
      setIsLoggedIn,
      userName,
      setUserName,
      selectedDepartment,
      setSelectedDepartment,
    }),
    [theme, isLoggedIn, userName, selectedDepartment]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
