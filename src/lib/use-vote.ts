"use client";

import { useEffect, useState, useCallback } from "react";

export type VoteChoice = "up" | "down" | null;

const STORAGE_KEY_PREFIX = "univ_ranking_vote_";
const COUNTS_KEY_PREFIX = "univ_ranking_vote_counts_";
const VOTE_EVENT = "univ-vote-updated";

function seedVotes(slug: string): { up: number; down: number } {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return {
    up: 18 + (hash % 45),
    down: 3 + (hash % 12),
  };
}

interface VoteEventDetail {
  slug: string;
  up: number;
  down: number;
  userVote: VoteChoice;
}

export function useVote(slug: string, initialUp?: number, initialDown?: number) {
  const defaultSeed = seedVotes(slug);
  const [up, setUp] = useState(initialUp ?? defaultSeed.up);
  const [down, setDown] = useState(initialDown ?? defaultSeed.down);
  const [userVote, setUserVote] = useState<VoteChoice>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    const baseSeed = seedVotes(slug);

    // localStorage에서 저장된 투표 및 카운트 복원
    try {
      const savedVote = localStorage.getItem(`${STORAGE_KEY_PREFIX}${slug}`);
      if (savedVote === "up" || savedVote === "down") {
        setUserVote(savedVote);
      } else {
        setUserVote(null);
      }

      const savedCounts = localStorage.getItem(`${COUNTS_KEY_PREFIX}${slug}`);
      if (savedCounts) {
        const parsed = JSON.parse(savedCounts) as { up: number; down: number };
        if (typeof parsed.up === "number" && typeof parsed.down === "number") {
          setUp(parsed.up);
          setDown(parsed.down);
        }
      } else {
        setUp(initialUp ?? baseSeed.up);
        setDown(initialDown ?? baseSeed.down);
      }
    } catch {
      // ignore storage errors
    }

    // 다른 컴포넌트에서 같은 대학 투표 시 즉시 동기화
    const onVoteEvent = (e: Event) => {
      const detail = (e as CustomEvent<VoteEventDetail>).detail;
      if (!active || detail.slug !== slug) return;
      setUp(detail.up);
      setDown(detail.down);
      setUserVote(detail.userVote);
    };

    window.addEventListener(VOTE_EVENT, onVoteEvent);
    return () => {
      active = false;
      window.removeEventListener(VOTE_EVENT, onVoteEvent);
    };
  }, [slug, initialUp, initialDown]);

  const vote = useCallback(
    async (choice: "up" | "down") => {
      if (submitting) return;
      setSubmitting(true);

      const prevVote = userVote;
      const nextVote: VoteChoice = prevVote === choice ? null : choice;

      let nextUp = up;
      let nextDown = down;
      if (prevVote === "up") nextUp = Math.max(0, nextUp - 1);
      if (prevVote === "down") nextDown = Math.max(0, nextDown - 1);
      if (nextVote === "up") nextUp += 1;
      if (nextVote === "down") nextDown += 1;

      setUp(nextUp);
      setDown(nextDown);
      setUserVote(nextVote);

      try {
        if (nextVote) {
          localStorage.setItem(`${STORAGE_KEY_PREFIX}${slug}`, nextVote);
        } else {
          localStorage.removeItem(`${STORAGE_KEY_PREFIX}${slug}`);
        }
        localStorage.setItem(
          `${COUNTS_KEY_PREFIX}${slug}`,
          JSON.stringify({ up: nextUp, down: nextDown })
        );
      } catch {
        // ignore
      }

      window.dispatchEvent(
        new CustomEvent<VoteEventDetail>(VOTE_EVENT, {
          detail: { slug, up: nextUp, down: nextDown, userVote: nextVote },
        })
      );

      // 인메모리 API와 best-effort 동기화 (실패 시 localStorage 유지)
      try {
        await fetch("/api/votes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, vote: choice, prevVote }),
        });
      } catch {
        // offline/local fallback
      } finally {
        setSubmitting(false);
      }
    },
    [slug, up, down, userVote, submitting]
  );

  return { up, down, userVote, submitting, vote };
}
