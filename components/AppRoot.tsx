"use client"

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

type IContextProps = {
  mounted: boolean;
};

import ReactLenis from "lenis/react";
import FontComp from "./FontComp";



const AppContext = createContext<IContextProps | undefined>(undefined);

const AppRoot: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <ReactLenis root>
        <AppContext.Provider value={{ mounted }}>
         
            <FontComp>{children}</FontComp>
        </AppContext.Provider>
      </ReactLenis>
    </>
  );
};

export const useAppContext = () => {
  const props = useContext(AppContext);
  if (!props)
    throw new Error("useAppContext must be used within an AppProvider");
  return props;
};

export default AppRoot;
