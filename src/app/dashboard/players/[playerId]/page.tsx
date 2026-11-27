
'use client';

import { useParams, useRouter } from 'next/navigation';
import { players, teams, calculateStats } from '@/lib/data';
import { motion } from 'framer-motion';
import { ChevronLeft, Star, Target, Shield, Zap, Award, Activity } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import placeholderImages from '@/app/lib/placeholder-images.json';

export default function PlayerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const playerId = params.playerId as string;
  const player = players.find(p => p.id === playerId);
  const team = teams.find(t => t.id === player?.teamId);

  if (!player || !team) {
    return <div className="text-center py-20 text-2xl">Player not found</div>;
  }

  const stats = calculateStats(player);

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 max-w-6xl mx-auto space-y-8">
      <Button 
        variant="ghost" 
        onClick={() => router.back()}
        className="text-white/60 hover:text-primary hover:bg-white/5 gap-2 mb-4"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Team
      </Button>

      {/* Hero Header */}
      <div className="grid md:grid-cols-3 gap-8 items-end">
        <div className="relative group">
          <div className="aspect-square rounded-2xl overflow-hidden glass border-primary/20">
            <img 
              src={player.image} 
              alt={player.name} 
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
              data-ai-hint={placeholderImages.playerPlaceholder.hint}
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary text-black rounded-2xl flex items-center justify-center text-4xl shadow-xl">
            {team.logo}
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <div className="space-y-1">
            <p className="text-primary font-bold tracking-widest uppercase text-sm">{team.name}</p>
            <h1 className="text-5xl md:text-7xl font-black font-headline italic tracking-tighter uppercase leading-none">
              {player.name}
            </h1>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="glass px-6 py-3 rounded-xl border-white/5">
              <p className="text-[10px] text-white/40 uppercase font-black mb-1">Matches</p>
              <p className="text-2xl font-black">{player.matches}</p>
            </div>
            <div className="glass px-6 py-3 rounded-xl border-white/5">
              <p className="text-[10px] text-white/40 uppercase font-black mb-1">Batting Avg</p>
              <p className="text-2xl font-black">{stats.battingAverage}</p>
            </div>
            <div className="glass px-6 py-3 rounded-xl border-white/5">
              <p className="text-[10px] text-white/40 uppercase font-black mb-1">Bowling Econ</p>
              <p className="text-2xl font-black">{stats.economy}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Tabs */}
      <Tabs defaultValue="batting" className="w-full">
        <TabsList className="bg-white/5 p-1 rounded-xl w-full md:w-auto h-auto">
          <TabsTrigger 
            value="batting" 
            className="flex-1 md:flex-none px-8 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase text-xs tracking-widest"
          >
            Batting Statistics
          </TabsTrigger>
          <TabsTrigger 
            value="bowling" 
            className="flex-1 md:flex-none px-8 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase text-xs tracking-widest"
          >
            Bowling Statistics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="batting" className="mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Total Runs', value: player.runs, icon: Star },
              { label: 'Strike Rate', value: stats.strikeRate, icon: Zap },
              { label: 'Highest Score', value: player.highestScore, icon: Award },
              { label: 'Fours', value: player.fours, icon: Activity },
              { label: 'Sixes', value: player.sixes, icon: Activity },
              { label: '30s', value: player.thirties, icon: Shield },
              { label: '50s', value: player.fifties, icon: Shield },
              { label: '100s', value: player.hundreds, icon: Trophy },
            ].map((stat) => (
              <Card key={stat.label} className="glass border-none hover:bg-white/10 transition-colors">
                <CardContent className="p-6 text-center space-y-2">
                  <stat.icon className="w-6 h-6 text-primary mx-auto opacity-50" />
                  <div>
                    <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">{stat.label}</p>
                    <p className="text-3xl font-black">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bowling" className="mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Wickets', value: player.wickets, icon: Target },
              { label: 'Economy', value: stats.economy, icon: Activity },
              { label: 'Overs Bowled', value: player.overs, icon: Activity },
              { label: 'Runs Conceded', value: player.runsConceded, icon: Zap },
              { label: 'Best Bowling', value: player.bestBowling, icon: Award },
              { label: '3w Hauls', value: player.threeWickets, icon: Shield },
              { label: '5w Hauls', value: player.fiveWickets, icon: Shield },
              { label: 'Dot Balls', value: player.dotBalls, icon: Star },
            ].map((stat) => (
              <Card key={stat.label} className="glass border-none hover:bg-white/10 transition-colors">
                <CardContent className="p-6 text-center space-y-2">
                  <stat.icon className="w-6 h-6 text-primary mx-auto opacity-50" />
                  <div>
                    <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">{stat.label}</p>
                    <p className="text-3xl font-black">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <footer className="pt-20 pb-8 text-center text-white/20 text-xs font-black uppercase tracking-widest">
        NovaTech Pro Cricket Data Engine v1.0
      </footer>
    </div>
  );
}

import { Trophy } from 'lucide-react';
