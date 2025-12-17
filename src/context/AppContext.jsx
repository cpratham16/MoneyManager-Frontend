import { createContext, useState } from "react";

const AppContext = createContext();

export const AppContextProvider =({ children }) => {

    const [user, setuser] = useState(null);


  const contextValue = {
    user
    // Define shared state and functions here
  };
    return (
        <AppContext.Provider value={contextValue}>   
            {children}
        </AppContext.Provider>
    );
}