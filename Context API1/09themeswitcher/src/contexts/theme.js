import { createContext, useContext } from "react";

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => {}, /* Empty function */
    lightTheme: () => {} /* Empty function */
});

                            /* 
                                Context file sirf:

                                context banati hai

                                structure define karti hai

                                State aur logic:

                                App ya Provider component me hota hai
                                                                        */


export const ThemeProvider = ThemeContext.Provider;

export default function useTheme() {
    return useContext(ThemeContext);
}




