"use client";

export function getVoterId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("aishare_voter_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("aishare_voter_id", id);
  }
  return id;
}
