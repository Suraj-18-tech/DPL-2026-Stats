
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
 * This function handles player generation. 
 * If you want to add specific players manually, you can replace this logic
 * with a hardcoded array of Player objects.
 */
const generatePlayers = (): Player[] => {
  const allPlayers: Player[] = [];
  teams.forEach((team) => {
    for (let i = 1; i <= 13; i++) {
      const isBatsman = i <= 6;
      
      allPlayers.push({
        id: `${team.id}-p${i}`,
        name: `${team.name} Player ${i}`, // EDIT THIS for custom names
        teamId: team.id,
        image: placeholderImages.playerPlaceholder.url,
        matches: 10,
        // Batting Stats - EDIT THESE for custom performance
        runs: isBatsman ? Math.floor(Math.random() * 400) + 200 : Math.floor(Math.random() * 150),
        highestScore: Math.floor(Math.random() * 80) + 20,
        ballsFaced: Math.floor(Math.random() * 300) + 100,
        battingInnings: 10,
        dismissals: Math.floor(Math.random() * 8) + 2,
        fours: Math.floor(Math.random() * 40),
        sixes: Math.floor(Math.random() * 20),
        ducks: Math.floor(Math.random() * 2),
        thirties: Math.floor(Math.random() * 5),
        fifties: Math.floor(Math.random() * 4),
        hundreds: Math.random() > 0.9 ? 1 : 0,
        // Bowling Stats - EDIT THESE for custom performance
        wickets: !isBatsman ? Math.floor(Math.random() * 15) + 5 : Math.floor(Math.random() * 3),
        overs: !isBatsman ? Math.floor(Math.random() * 30) + 10 : 0,
        runsConceded: !isBatsman ? Math.floor(Math.random() * 250) + 100 : 0,
        bestBowling: `${Math.floor(Math.random() * 4)}/${Math.floor(Math.random() * 25)}`,
        threeWickets: Math.floor(Math.random() * 3),
        fiveWickets: Math.random() > 0.95 ? 1 : 0,
        dotBalls: Math.floor(Math.random() * 100),
      });
    }
  });
  return allPlayers;
};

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
