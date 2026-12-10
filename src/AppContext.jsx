import { createContext, useContext, useState } from "react";
import { history as seedHistory } from "./data/demo.js";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("vg_user") || "null");
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(readUser);
  const [audio, setAudio] = useState(null); // { name, size, duration, url, source }
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(seedHistory);

  const login = (u) => {
    const next = { name: "", email: "", ...readUser(), ...u };
    localStorage.setItem("vg_user", JSON.stringify(next));
    setUser(next);
  };
  const logout = () => {
    localStorage.removeItem("vg_user");
    setUser(null);
    setAudio(null);
    setResult(null);
  };
  const addToHistory = (r) => setHistory((h) => [r, ...h]);
  const deleteHistory = (id) => setHistory((h) => h.filter((x) => x.id !== id));

  return (
    <Ctx.Provider
      value={{ user, login, logout, audio, setAudio, result, setResult, history, addToHistory, deleteHistory }}
    >
      {children}
    </Ctx.Provider>
  );
}
