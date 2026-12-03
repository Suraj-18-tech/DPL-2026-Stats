
export type Team = {
  id: string;
  name: string;
  logo: string;
  color: string;
  gradient: string;
  matchesPlayed: number;
  totalRuns: number;
  totalWickets: number;
  rank: string;
  teamwin: number;
};

export type Player = {
  id: string;
  name: string;
  teamId: string;
  image: string;
  matches: number;
  // Batting Stats
  runs: number;
  highestScore: number;
  ballsFaced: number;
  battingInnings: number;
  dismissals: number;
  fours: number;
  sixes: number;
  ducks: number;
  thirties: number;
  fifties: number;
  hundreds: number;
  // Bowling Stats
  wickets: number;
  overs: number;
  runsConceded: number;
  bestBowling: string;
  threeWickets: number;
  fiveWickets: number;
  dotBalls: number;
};

export type CricketStats = {
  battingAverage: number;
  strikeRate: number;
  economy: number;
};
