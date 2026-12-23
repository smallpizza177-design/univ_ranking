export interface VoteCounts {
  up: number;
  down: number;
}

// 서버리스/개발 환경에서 동작하는 인메모리 폴백 저장소
// (재시작 시 초기화될 수 있으며, 클라이언트 localStorage와 함께 동작)
const globalForVotes = globalThis as unknown as {
  __univRankingVotes?: Map<string, VoteCounts>;
};

const voteStore: Map<string, VoteCounts> =
  globalForVotes.__univRankingVotes ?? new Map<string, VoteCounts>();

if (!globalForVotes.__univRankingVotes) {
  globalForVotes.__univRankingVotes = voteStore;
}

// 대학별 초기 시드 투표수 (slug 문자열 기반 결정론적 생성)
function seedVotes(slug: string): VoteCounts {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return {
    up: 18 + (hash % 45),
    down: 3 + (hash % 12),
  };
}

export function getVotes(slug: string): VoteCounts {
  let entry = voteStore.get(slug);
  if (!entry) {
    entry = seedVotes(slug);
    voteStore.set(slug, entry);
  }
  return { ...entry };
}

export function applyVote(
  slug: string,
  vote: "up" | "down",
  prevVote?: "up" | "down" | null
): VoteCounts {
  const current = getVotes(slug);
  if (prevVote === "up") current.up = Math.max(0, current.up - 1);
  if (prevVote === "down") current.down = Math.max(0, current.down - 1);

  if (prevVote !== vote) {
    current[vote] += 1;
  }

  voteStore.set(slug, current);
  return { ...current };
}
