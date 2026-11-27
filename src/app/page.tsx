
'use client';

import { useState } from 'react';
import { teams, players, calculateStats } from '@/lib/data';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Download, Star, Target, FileSpreadsheet, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import * as XLSX from 'xlsx';
import placeholderImages from '@/app/lib/placeholder-images.json';

export default function LandingPage() {
  const [isExporting, setIsExporting] = useState(false);

  const top20Batsmen = [...players].sort((a, b) => b.runs - a.runs).slice(0, 20);
  const top20Bowlers = [...players].sort((a, b) => b.wickets - a.wickets).slice(0, 20);

  const exportToExcel = (type: 'all' | 'batting' | 'bowling') => {
    setIsExporting(true);
    setTimeout(() => {
      let battingData: any[] = [];
      let bowlingData: any[] = [];

      players.forEach(p => {
        const stats = calculateStats(p);
        const teamName = teams.find(t => t.id === p.teamId)?.name;

        battingData.push({
          'Player Name': p.name,
          'Team': teamName,
          'Matches': p.matches,
          'Runs': p.runs,
          'Average': stats.battingAverage,
          'SR': stats.strikeRate,
          '4s': p.fours,
          '6s': p.sixes
        });

        bowlingData.push({
          'Player Name': p.name,
          'Team': teamName,
          'Wickets': p.wickets,
          'Economy': stats.economy,
          'Best': p.bestBowling
        });
      });

      const wb = XLSX.utils.book_new();
      if (type === 'all' || type === 'batting') {
        const ws = XLSX.utils.json_to_sheet(battingData);
        XLSX.utils.book_append_sheet(wb, ws, "Batting Statistics");
      }
      if (type === 'all' || type === 'bowling') {
        const ws = XLSX.utils.json_to_sheet(bowlingData);
        XLSX.utils.book_append_sheet(wb, ws, "Bowling Statistics");
      }
      XLSX.writeFile(wb, `NovaTech_Cricket_Stats_${type}.xlsx`);
      setIsExporting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={placeholderImages.stadiumHero.url} 
            alt="Cricket Stadium" 
            className="w-full h-full object-cover opacity-30"
            data-ai-hint={placeholderImages.stadiumHero.hint}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black"></div>
        </div>
        
        <div className="container relative z-10 mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black font-headline mb-6 tracking-tighter italic">
              NOVATECH <span className="text-primary orange-glow">CRICKET PRO</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 font-medium">
              Advanced tournament management and high-performance statistics engine for professional cricket leagues.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Teams Grid */}
      <section id="teams" className="container mx-auto px-4 py-24 border-t border-white/5">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-black font-headline italic tracking-tighter">LEAGUE TEAMS</h2>
            <div className="w-32 h-2 bg-primary mt-2"></div>
          </div>
          <p className="text-white/60 max-w-md">Access dedicated performance hubs for each of our 6 professional franchises.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teams.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={`/dashboard/teams/${team.id}`}>
                <Card className="glass-card border-none group overflow-hidden bg-white/5 hover:bg-primary transition-all duration-500">
                  <CardContent className="p-8 relative">
                    <div className="absolute -right-6 -top-6 text-9xl opacity-10 group-hover:scale-125 transition-transform text-white">
                      {team.logo}
                    </div>
                    <div className="relative z-10">
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{team.logo}</div>
                      <h3 className="text-3xl font-black font-headline mb-6 group-hover:text-black transition-colors">{team.name.toUpperCase()}</h3>
                      <div className="space-y-3">
                        <div className="bg-black/40 p-4 rounded border border-white/5 group-hover:border-black/20 flex justify-between items-center">
                          <div>
                            <p className="text-[10px] text-white/40 uppercase font-bold group-hover:text-black/60">Matches Played</p>
                            <p className="text-lg font-black group-hover:text-black">{team.matchesPlayed}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] text-white/40 uppercase font-bold group-hover:text-black/60">Final Status</p>
                            <p className="text-lg font-black group-hover:text-black">{team.rank}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats" className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black font-headline tracking-tighter mb-4 italic">TOP PERFORMANCE <span className="text-primary">LEADERBOARDS</span></h2>
            <p className="text-white/50">Real-time updated tournament rankings for batting and bowling excellence.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Top 20 Batsmen */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Star className="text-primary w-8 h-8" />
                <h3 className="text-2xl font-black font-headline italic">TOP 20 BATSMEN</h3>
              </div>
              <div className="glass rounded-xl overflow-hidden">
                <div className="bg-white/10 p-4 grid grid-cols-12 gap-2 text-[10px] font-black uppercase tracking-widest text-white/60">
                  <div className="col-span-1">RK</div>
                  <div className="col-span-6">PLAYER</div>
                  <div className="col-span-3 text-right">RUNS</div>
                  <div className="col-span-2 text-right">AVG</div>
                </div>
                <div className="divide-y divide-white/5">
                  {top20Batsmen.map((player, idx) => (
                    <Link key={player.id} href={`/dashboard/players/${player.id}`}>
                      <div className="p-4 grid grid-cols-12 gap-2 items-center hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className={`col-span-1 font-black ${idx < 3 ? 'text-primary' : 'text-white/40'}`}>{idx + 1}</div>
                        <div className="col-span-6 flex items-center gap-3">
                          <img 
                            src={player.image} 
                            className="w-8 h-8 rounded-full border border-white/10 object-cover" 
                            alt={player.name} 
                            data-ai-hint={placeholderImages.playerPlaceholder.hint}
                          />
                          <div className="truncate">
                            <p className="font-bold text-sm truncate group-hover:text-primary transition-colors">{player.name}</p>
                            <p className="text-[10px] text-white/40 font-bold">{teams.find(t => t.id === player.teamId)?.name}</p>
                          </div>
                        </div>
                        <div className="col-span-3 text-right font-black">{player.runs}</div>
                        <div className="col-span-2 text-right text-white/60 text-sm">{calculateStats(player).battingAverage}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Top 20 Bowlers */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Target className="text-primary w-8 h-8" />
                <h3 className="text-2xl font-black font-headline italic">TOP 20 BOWLERS</h3>
              </div>
              <div className="glass rounded-xl overflow-hidden">
                <div className="bg-white/10 p-4 grid grid-cols-12 gap-2 text-[10px] font-black uppercase tracking-widest text-white/60">
                  <div className="col-span-1">RK</div>
                  <div className="col-span-6">PLAYER</div>
                  <div className="col-span-3 text-right">WICKETS</div>
                  <div className="col-span-2 text-right">ECON</div>
                </div>
                <div className="divide-y divide-white/5">
                  {top20Bowlers.map((player, idx) => (
                    <Link key={player.id} href={`/dashboard/players/${player.id}`}>
                      <div className="p-4 grid grid-cols-12 gap-2 items-center hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className={`col-span-1 font-black ${idx < 3 ? 'text-primary' : 'text-white/40'}`}>{idx + 1}</div>
                        <div className="col-span-6 flex items-center gap-3">
                          <img 
                            src={player.image} 
                            className="w-8 h-8 rounded-full border border-white/10 object-cover" 
                            alt={player.name} 
                            data-ai-hint={placeholderImages.playerPlaceholder.hint}
                          />
                          <div className="truncate">
                            <p className="font-bold text-sm truncate group-hover:text-primary transition-colors">{player.name}</p>
                            <p className="text-[10px] text-white/40 font-bold">{teams.find(t => t.id === player.teamId)?.name}</p>
                          </div>
                        </div>
                        <div className="col-span-3 text-right font-black">{player.wickets}</div>
                        <div className="col-span-2 text-right text-white/60 text-sm">{calculateStats(player).economy}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Export Section */}
      <section id="export" className="py-24 container mx-auto px-4">
        <Card className="glass border-primary/20 bg-primary/5 overflow-hidden relative">
          <div className="absolute right-0 top-0 opacity-5 -translate-y-1/4 translate-x-1/4">
            <FileSpreadsheet className="w-96 h-96" />
          </div>
          <CardHeader className="text-center">
            <h2 className="text-4xl font-black font-headline italic tracking-tighter">ANALYTICS EXPORT CENTER</h2>
            <CardDescription className="text-white/60">Generate professional league reports in Excel format instantly.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-12 gap-8 relative z-10">
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg" 
                onClick={() => exportToExcel('all')} 
                disabled={isExporting}
                className="bg-primary text-black hover:bg-white font-black px-10 orange-glow"
              >
                {isExporting ? <Loader2 className="animate-spin mr-2" /> : <Download className="mr-2" />}
                DOWNLOAD COMPLETE DATABASE
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => exportToExcel('batting')} 
                disabled={isExporting}
                className="border-white/20 hover:border-primary font-bold"
              >
                BATTING STATS ONLY
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => exportToExcel('bowling')} 
                disabled={isExporting}
                className="border-white/20 hover:border-primary font-bold"
              >
                BOWLING STATS ONLY
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="py-12 border-t border-white/10 text-center text-white/40 text-sm">
        <p>&copy; 2024 NOVATECH PRO CRICKET LEAGUE. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}
