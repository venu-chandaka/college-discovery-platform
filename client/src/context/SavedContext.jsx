import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  saveCollegeAPI,
  getSavedCollegesAPI,
  removeSavedCollegeAPI,
} from "../services/userService";

import { useAuth } from "./AuthContext";

const SavedContext = createContext();

export function SavedProvider({
  children,
}) {

  const { user } = useAuth();

  const [savedColleges, setSavedColleges] =
    useState([]);

  useEffect(() => {

    if (user) {
      fetchSavedColleges();
    }

  }, [user]);

  const fetchSavedColleges =
    async () => {

      try {

        const data =
          await getSavedCollegesAPI(
            user.token
          );

        setSavedColleges(data);

      } catch (error) {

        console.log(error);
      }
    };

  const saveCollege = async (
    college
  ) => {

    try {

      await saveCollegeAPI(
        college._id,
        user.token
      );

      fetchSavedColleges();

    } catch (error) {

      console.log(error);
    }
  };

  const removeCollege = async (
    id
  ) => {

    try {

      await removeSavedCollegeAPI(
        id,
        user.token
      );

      fetchSavedColleges();

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <SavedContext.Provider
      value={{
        savedColleges,
        saveCollege,
        removeCollege,
      }}
    >
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}