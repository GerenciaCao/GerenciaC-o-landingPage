import { createContext, useContext } from "react";
export const ContextoDemo=createContext(null);
export function useSessaoDemo(){return useContext(ContextoDemo);}
