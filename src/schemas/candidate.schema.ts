import { z } from "zod";

export const candidateSchema = z.object({
  name: z.string().min(1, "Name required."),
  roll_no: z.string().min(1, "Roll no. required."),
  category_id: z.number("Select a category."),
  photo: z.instanceof(File, { error: "Photo required." }),
});

export type TCandidate = z.infer<typeof candidateSchema>;
