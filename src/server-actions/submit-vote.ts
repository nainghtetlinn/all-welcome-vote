"use server";

import { createClient } from "@/lib/supabase/server";

function onlyUnique<T>(value: T, index: number, array: T[]) {
  return array.indexOf(value) === index;
}

type TVote = Record<string, string>;

export type SubmitVoteResponse = {
  success: boolean;
  message: string;
};

export const submitVote = async (
  data: TVote,
  eventId: string,
): Promise<SubmitVoteResponse> => {
  const supabase = await createClient();
  const userResult = await supabase.auth.getUser();

  if (userResult.error)
    return { success: false, message: userResult.error.message };

  const voter = userResult.data.user;

  /**
    check if voter have already voted
   */
  const votesResult = await supabase
    .from("votes")
    .select()
    .eq("voter_id", voter.id)
    .eq("event_id", eventId);
  if (votesResult.error)
    return { success: false, message: votesResult.error.message };
  if (votesResult.data.length > 0)
    return { success: false, message: "You have already voted" };
  /********************************/

  /**
    check if all votes are valid
   */
  const candidateIds = Object.values(data);

  const candidatesResult = await supabase
    .from("candidates")
    .select()
    .in("id", candidateIds)
    .eq("event_id", eventId);
  if (candidatesResult.error)
    return { success: false, message: candidatesResult.error.message };
  if (candidatesResult.data.length !== candidateIds.filter(onlyUnique).length)
    return {
      success: false,
      message: "Invalid votes",
    };
  /********************************/

  /**
    create votes
   */
  const transformed: {
    candidate_id: string;
    event_id: string;
    voter_id: string;
  }[] = candidateIds.map((v) => ({
    candidate_id: v,
    event_id: eventId,
    voter_id: voter.id,
  }));
  const result = await supabase.from("votes").insert(transformed);
  if (result.error) return { success: false, message: result.error.message };
  /********************************/

  return { success: true, message: "Vote submitted successfully" };
};
