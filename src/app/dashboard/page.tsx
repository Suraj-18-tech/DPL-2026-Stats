
'use client';

import { teams, players } from '@/lib/data';
import { motion } from 'framer-motion';
import { Trophy, Users, Star, TrendingUp, Medal, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export default function DashboardOverview() {
  const totalRuns = teams.reduce((acc, t) => acc + t.totalRuns, 0);
  const totalWickets = teams.reduce((acc, t) => acc + t.totalWickets, 0);
  
  const teamRunsData = teams.map(t => ({ name: t.name, runs: t.totalRuns, color: t.color }));
  const topBatsmen = [...players].sort((a, b) => b.runs - a.runs).slice(0, 5);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline mb-2">LEAGUE OVERVIEW</h1>
          <p className="text-muted-foreground">Tournament stats and performance metrics at a glance.</p>
        </div>
        <div className="flex gap-2">
          <div className="glass px-4 py-2 rounded-lg border border-primary/20 flex items-center gap-2">
            <Medal className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Season 2024</span>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Runs', value: totalRuns, icon: Star, color: 'text-yellow-500' },
          { label: 'Total Wickets', value: totalWickets, icon: ShieldAlert, color: 'text-red-500' },
          { label: 'Matches Played', value: 60, icon: TrendingUp, color: 'text-blue-500' },
          { label: 'Active Players', value: 78, icon: Users, color: 'text-green-500' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass shadow-none border-none">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Total</span>
                </div>
                <h3 className="text-3xl font-bold font-headline">{stat.value.toLocaleString()}</h3>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Team Runs Chart */}
        <Card className="lg:col-span-2 glass border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-lg font-headline flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" /> Team Performance (Runs)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamRunsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                <XAxis dataKey="name" stroke="#a0aec0" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#a0aec0" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a202c', border: 'none', borderRadius: '8px', color: '#fff' }}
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
            <CardTitle className="text-lg font-headline">Top Batsmen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {topBatsmen.map((player, i) => (
              <div key={player.id} className="flex items-center gap-4 group">
                <div className="relative">
                  <img src={player.image} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" alt="" />
                  <div className="absolute -bottom-1 -right-1 bg-primary text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                    {i + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm group-hover:text-primary transition-colors">{player.name}</p>
                  <p className="text-xs text-muted-foreground">{teams.find(t => t.id === player.teamId)?.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{player.runs}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Runs</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
