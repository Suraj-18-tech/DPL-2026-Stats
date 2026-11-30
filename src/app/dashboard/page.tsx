'use client';

import { teams, players } from '@/lib/data';
import { motion } from 'framer-motion';
import { Trophy, Users, Star, TrendingUp, Medal } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { StatCards } from '@/components/dashboard/StatCards';

export default function DashboardOverview() {
  const teamRunsData = teams.map(t => ({ name: t.name, runs: t.totalRuns, color: t.color }));
  const topBatsmen = [...players].sort((a, b) => b.runs - a.runs).slice(0, 5);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline mb-2 text-primary">ADMIN DASHBOARD</h1>
          <p className="text-muted-foreground uppercase tracking-widest text-xs font-bold">DPL Season 2026 • Management Hub</p>
        </div>
        <div className="flex gap-2">
          <div className="glass px-4 py-2 rounded-lg border border-primary/20 flex items-center gap-2">
            <Medal className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Active Season</span>
          </div>
        </div>
      </header>

      {/* Stats Cards Component */}
      <StatCards />

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Team Runs Chart */}
        <Card className="lg:col-span-2 glass border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-lg font-headline flex items-center gap-2 uppercase italic">
              <Trophy className="w-5 h-5 text-primary" /> Franchise Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamRunsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                <XAxis dataKey="name" stroke="#a0aec0" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#a0aec0" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="runs" radius={[4, 4, 0, 0]}>
                  {teamRunsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Performers List */}
        <Card className="glass border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-lg font-headline uppercase italic">Top Batsmen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {topBatsmen.map((player, i) => (
              <div key={player.id} className="flex items-center gap-4 group">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 bg-black">
                    <img src={player.image} className="w-full h-full object-cover opacity-80" alt="" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-primary text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold text-black">
                    {i + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm group-hover:text-primary transition-colors">{player.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase font-black">{teams.find(t => t.id === player.teamId)?.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{player.runs}</p>
                  <p className="text-[8px] text-muted-foreground uppercase font-black">Runs</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
