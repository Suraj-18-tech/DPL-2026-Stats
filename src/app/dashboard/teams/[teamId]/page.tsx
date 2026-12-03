
'use client';

import { useParams } from 'next/navigation';
import { teams, players } from '@/lib/data';
import { motion } from 'framer-motion';
import { Trophy, Target, TrendingUp, Users } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import placeholderImages from '@/app/lib/placeholder-images.json';
import Link from 'next/link';

export default function TeamDashboard() {
  const params = useParams();
  const teamId = params.teamId as string;
  const team = teams.find(t => t.id === teamId);
  const teamPlayers = players.filter(p => p.teamId === teamId);

  if (!team) return <div className="text-center py-20 text-2xl">Team not found</div>;

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 py-8">
      {/* Team Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative p-8 rounded-3xl overflow-hidden bg-gradient-to-r ${team.gradient}`}
      >
        <div className="absolute right-0 top-0 opacity-10 translate-x-1/4 -translate-y-1/4 text-[20rem]">
          {team.logo}
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="text-8xl bg-white/20 p-6 rounded-2xl backdrop-blur-md">
            {team.logo}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-black font-headline mb-2">{team.name.toUpperCase()}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-none py-2 px-4 text-lg">
                13 Players
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-none py-2 px-4 text-lg">
                {team.matchesPlayed} Matches
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass border-none">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-red-500/20 rounded-xl text-red-500">
              <Target className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">Total Matches Won</p>
              <p className="text-3xl font-bold font-headline">{team.totalWickets}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass border-none">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-500/20 rounded-xl text-orange-500">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">Highest Score</p>
              <p className="text-3xl font-bold font-headline">{team.totalRuns}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass border-none">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-500/20 rounded-xl text-purple-500">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">Win Rate</p>
              <p className="text-3xl font-bold font-headline">{team.teamwin}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Players Grid */}
      <div>
        <h2 className="text-2xl font-bold font-headline mb-6 flex items-center gap-2">
          <Users className="text-primary" /> TEAM SQUAD (13)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamPlayers.map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <Link href={`/dashboard/players/${player.id}`}>
                <Card className="glass-card border-none overflow-hidden group">
                  <div className="aspect-square overflow-hidden bg-white/5">
                    <img 
                      src={player.image} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                      alt={player.name} 
                      data-ai-hint={placeholderImages.playerPlaceholder.hint}
                    />
                  </div>
                  <CardContent className="p-4 relative bg-black/40">
                    <div className="absolute -top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-primary text-black">
                      #{i + 1}
                    </div>
                    <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{player.name}</h3>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Runs: <span className="text-white font-bold">{player.runs}</span></span>
                      <span className="text-muted-foreground">Wkts: <span className="text-white font-bold">{player.wickets}</span></span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
