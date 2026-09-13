import { JHARKHAND_DISTRICTS, CIVIC_DOMAINS } from "../utils/jharkhandData";
import { getUser } from "../auth/authStorage";

export async function challengeLoader() {
  let currentUser = null;
  try {
    currentUser = getUser();
  } catch {
    // ignore
  }

  return {
    districts: JHARKHAND_DISTRICTS,
    domains: CIVIC_DOMAINS,
    currentUser,
    defaultState: "Jharkhand",
  };
}

