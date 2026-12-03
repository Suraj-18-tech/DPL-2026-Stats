'use client';

import { useState } from 'react';
import { teams, players, calculateStats } from '@/lib/data';
import * as XLSX from 'xlsx';
import { Download, FileSpreadsheet, Loader2, CheckCircle, Table } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ExportPage() {
  const [isExporting, setIsExporting] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState('all');

  const exportToExcel = (type: 'all' | 'batting' | 'bowling' | 'team') => {
    setIsExporting(true);
    
    setTimeout(() => {
      const wb = XLSX.utils.book_new();
      
      if (type === 'all' || type === 'team') {
        const playersToExport = type === 'team' 
          ? players.filter(p => p.teamId === selectedTeam) 
          : players;

        const combinedData = playersToExport.map(p => {
          const stats = calculateStats(p);
          const teamName = teams.find(t => t.id === p.teamId)?.name;
          return {
            'Player Name': p.name,
            'Team': teamName,
            'Matches': p.matches,
            // Batting
            'Batting Innings': p.battingInnings,
            'Runs Scored': p.runs,
            'Balls Faced': p.ballsFaced,
            'Highest Score': p.highestScore,
            'Batting Avg': stats.battingAverage,
            'Batting SR': stats.strikeRate,
            '4s': p.fours,
            '6s': p.sixes,
            '30s': p.thirties,
            '50s': p.fifties,
            '100s': p.hundreds,
            'Ducks': p.ducks,
            // Bowling
            'Wickets': p.wickets,
            'Overs Bowled': p.overs,
            'Runs Conceded': p.runsConceded,
            'Economy': stats.economy,
            'Best Bowling': p.bestBowling,
            '3w Hauls': p.threeWickets,
            '5w Hauls': p.fiveWickets,
            'Dot Balls': p.dotBalls
          };
        });
        const ws = XLSX.utils.json_to_sheet(combinedData);
        XLSX.utils.book_append_sheet(wb, ws, "Complete Player Stats");
      } else if (type === 'batting') {
        const battingData = players.map(p => {
          const stats = calculateStats(p);
          return {
            'Player Name': p.name,
            'Team': teams.find(t => t.id === p.teamId)?.name,
            'Matches': p.matches,
            'Runs': p.runs,
            'Average': stats.battingAverage,
            'SR': stats.strikeRate
          };
        });
        const ws = XLSX.utils.json_to_sheet(battingData);
        XLSX.utils.book_append_sheet(wb, ws, "Batting Stats");
      } else if (type === 'bowling') {
        const bowlingData = players.map(p => {
          const stats = calculateStats(p);
          return {
            'Player Name': p.name,
            'Team': teams.find(t => t.id === p.teamId)?.name,
            'Matches': p.matches,
            'Wickets': p.wickets,
            'Economy': stats.economy,
            'Best': p.bestBowling
          };
        });
        const ws = XLSX.utils.json_to_sheet(bowlingData);
        XLSX.utils.book_append_sheet(wb, ws, "Bowling Stats");
      }

      const fileName = type === 'team' 
        ? `${teams.find(t => t.id === selectedTeam)?.name}_Complete_Stats.xlsx`
        : `DPL_2026_${type === 'all' ? 'Full_Database' : type + '_Stats'}.xlsx`;

      XLSX.writeFile(wb, fileName);
      setIsExporting(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline mb-2">EXCEL EXPORT CENTER</h1>
        <p className="text-muted-foreground">Generate and download professional league statistics reports with all data fields.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Full League Export */}
        <Card className="glass border-none overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <FileSpreadsheet className="w-20 h-20" />
          </div>
          <CardHeader>
            <CardTitle className="text-xl font-headline">Complete League Data</CardTitle>
            <CardDescription>Export every single statistic for all players in one row per player.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={() => exportToExcel('all')} 
              disabled={isExporting}
              className="w-full bg-primary hover:bg-primary/90 flex items-center gap-2"
            >
              {isExporting ? <Loader2 className="animate-spin w-4 h-4" /> : <Download className="w-4 h-4" />}
              Download Complete Workbook
            </Button>
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={() => exportToExcel('batting')} variant="outline" className="glass hover:bg-white/10 text-xs">
                Batting Only
              </Button>
              <Button onClick={() => exportToExcel('bowling')} variant="outline" className="glass hover:bg-white/10 text-xs">
                Bowling Only
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Team-wise Export */}
        <Card className="glass border-none overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform text-secondary">
            <Table className="w-20 h-20" />
          </div>
          <CardHeader>
            <CardTitle className="text-xl font-headline">Team-Wise Export</CardTitle>
            <CardDescription>Select a specific team to download their complete player profiles in one row.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Select onValueChange={setSelectedTeam} defaultValue="all">
              <SelectTrigger className="glass border-white/10">
                <SelectValue placeholder="Select a team" />
              </SelectTrigger>
              <SelectContent className="glass">
                {teams.map(t => (
                  <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              onClick={() => exportToExcel('team')} 
              disabled={isExporting || selectedTeam === 'all'}
              className="w-full bg-secondary hover:bg-secondary/90 flex items-center gap-2"
            >
              {isExporting ? <Loader2 className="animate-spin w-4 h-4" /> : <Download className="w-4 h-4" />}
              Export Team Statistics
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="glass border-primary/20 bg-primary/5">
        <CardContent className="p-8 flex items-start gap-4">
          <CheckCircle className="w-8 h-8 text-primary mt-1" />
          <div>
            <h3 className="text-xl font-bold font-headline mb-2">FULL DATA CONSOLIDATION</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The export engine now places all metrics (Batting & Bowling) in a single row per player. This allows for easier analysis and sorting in Excel without switching between different sheets.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
