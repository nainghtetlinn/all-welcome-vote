"use client";

import { createContext, useContext, useState } from "react";
import { Tables } from "@/types/supabase";

type TCandidate = Tables<"candidates">;
type TCategory = Tables<"categories">;

type TVote = Record<string, TCandidate>;

const voteContext = createContext<{
  votes: TVote;
  updateVote: (category: TCategory, value: TCandidate | null) => void;
}>({
  votes: {},
  updateVote: () => {},
});

const VoteProvider = ({ children }: { children: React.ReactNode }) => {
  const [myVote, setMyVote] = useState<TVote>({});

  const updateVote = (category: TCategory, value: TCandidate | null) => {
    setMyVote((prev) => {
      if (value === null) {
        const { [category.name]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [category.name]: value,
      };
    });
  };

  return (
    <voteContext.Provider value={{ votes: myVote, updateVote }}>
      {children}
    </voteContext.Provider>
  );
};

export default VoteProvider;

export const useVoteContext = () => useContext(voteContext);
