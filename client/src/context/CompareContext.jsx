import { useState } from "react";
import { CompareContext } from "./compareContextValue";

export function CompareProvider({ children }) {

  const [compareItems, setCompareItems] = useState([]);

  const addToCompare = (college) => {

    const exists = compareItems.find(
      (item) => item._id === college._id
    );

    if (exists) return;

    if (compareItems.length >= 3) {
      alert("You can compare only 3 colleges");
      return;
    }

    setCompareItems([...compareItems, college]);
  };

  const removeFromCompare = (id) => {

    setCompareItems(
      compareItems.filter(
        (item) => item._id !== id
      )
    );
  };

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        addToCompare,
        removeFromCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}
