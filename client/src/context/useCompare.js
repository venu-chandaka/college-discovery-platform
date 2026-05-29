import { useContext } from "react";
import { CompareContext } from "./compareContextValue";

export function useCompare() {
  return useContext(CompareContext);
}
