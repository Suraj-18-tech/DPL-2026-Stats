import { Team, Player } from './types';
import placeholderImages from '@/app/lib/placeholder-images.json';

/**
 * Update this array to change Team names, logos, colors, and tournament ranks.
 */
export const teams: Team[] = [
  { id: 'alpha', name: 'Team Alpha', logo: '🦁', color: '#f97316', gradient: 'from-orange-500 to-red-600', matchesPlayed: 10, totalRuns: 1540, totalWickets: 65, rank: 'Champion' },
  { id: 'bravo', name: 'Team Bravo', logo: '🦅', color: '#3b82f6', gradient: 'from-blue-500 to-cyan-600', matchesPlayed: 10, totalRuns: 1420, totalWickets: 58, rank: 'Runner Up' },
  { id: 'charlie', name: 'Team Charlie', logo: '🐯', color: '#7c3aed', gradient: 'from-purple-500 to-indigo-600', matchesPlayed: 10, totalRuns: 1610, totalWickets: 72, rank: '3rd Place' },
  { id: 'delta', name: 'Team Delta', logo: '🐺', color: '#22c55e', gradient: 'from-green-500 to-emerald-600', matchesPlayed: 10, totalRuns: 1380, totalWickets: 55, rank: '4th Place' },
  { id: 'echo', name: 'Team Echo', logo: '🐉', color: '#ef4444', gradient: 'from-red-500 to-rose-600', matchesPlayed: 10, totalRuns: 1490, totalWickets: 60, rank: '5th Place' },
  { id: 'foxtrot', name: 'Team Foxtrot', logo: '🦊', color: '#eab308', gradient: 'from-yellow-500 to-orange-600', matchesPlayed: 10, totalRuns: 1560, totalWickets: 68, rank: '6th Place' },
];

/**
 * This function generates 13 players for each team with default values.
 * To add real player data:
 * 1. Change the names in the loops below.
 * 2. Or, replace this function entirely with a hardcoded array of Player objects.
 */
const generatePlayers = (): Player[] => {
  const allPlayers: Player[] = [];
  teams.forEach((team) => {
    for (let i = 1; i <= 13; i++) {
      allPlayers.push({
        id: `${team.id}-p${i}`,
        // EDIT: Replace this with actual player name, e.g., "John Doe"
        name: `${team.name} Player ${i}`, 
        teamId: team.id,
        image: placeholderImages.playerPlaceholder.url,
        matches: 0,
        
        // --- BATTING STATS (SET MANUALLY) ---
        runs: 0,
        highestScore: 0,
        ballsFaced: 0,
        battingInnings: 0,
        dismissals: 0,
        fours: 0,
        sixes: 0,
        ducks: 0,
        thirties: 0,
        fifties: 0,
        hundreds: 0,
        
        // --- BOWLING STATS (SET MANUALLY) ---
        wickets: 0,
        overs: 0,
        runsConceded: 0,
        bestBowling: '0/0',
        threeWickets: 0,
        fiveWickets: 0,
        dotBalls: 0,
      });
    }
  });
  return allPlayers;
};

/**
 * All league players are exported here.
 */
export const players: Player[] = generatePlayers();

/**
 * Utility function to calculate dynamic averages and strike rates.
 */
export const calculateStats = (player: Player) => {
  const battingAverage = player.dismissals > 0 ? player.runs / player.dismissals : player.runs;
  const strikeRate = player.ballsFaced > 0 ? (player.runs / player.ballsFaced) * 100 : 0;
  const economy = player.overs > 0 ? player.runsConceded / player.overs : 0;
  
  return {
    battingAverage: parseFloat(battingAverage.toFixed(2)),
    strikeRate: parseFloat(strikeRate.toFixed(2)),
    economy: parseFloat(economy.toFixed(2)),
  };
};