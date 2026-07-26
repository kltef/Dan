/**
 * Shared between the server action and the client form. Kept out of the
 * "use server" module, which may only export async functions.
 */

export type EstimateState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Record<string, string>;
};

export const initialEstimateState: EstimateState = {
  status: "idle",
  message: "",
  fieldErrors: {},
};

export const PROJECT_TYPES = [
  "Kitchen",
  "Bathroom",
  "Lanai enclosure",
  "Summer kitchen",
  "Addition",
  "Flooring or cabinets",
  "Roofing",
  "Something else",
] as const;
