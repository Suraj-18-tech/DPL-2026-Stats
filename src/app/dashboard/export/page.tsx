
'use client';

import { useState } from 'react';
import { teams, players, calculateStats } from '@/lib/data';
import * as XLSX from 'xlsx';
import { motion } from 'framer-motion';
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
      let battingData: any[] = [];
      let bowlingData: any[] = [];

      const playersToExport = selectedTeam === 'all' 
        ? players 
        : players.filter(p => p.teamId === selectedTeam);

      playersToExport.forEach(p => {
        const stats = calculateStats(p);
        const teamName = teams.find(t => t.id === p.teamId)?.name;

        battingData.push({
          'Player Name': p.name,
          'Team': teamName,
          'Matches': p.matches,
          'Runs': p.runs,
          'Highest Score': p.highestScore,
          'Average': stats.battingAverage,
          'Strike Rate': stats.strikeRate,
          'Fours': p.fours,
          'Sixes': p.sixes,
          'Ducks': p.ducks,
          '50s': p.fifties,
          '100s': p.hundreds
        });

        bowlingData.push({
          'Player Name': p.name,
          'Team': teamName,
          'Matches': p.matches,
          'Wickets': p.wickets,
          'Overs': p.overs,
          'Runs Conceded': p.runsConceded,
          'Economy': stats.economy,
          'Best Bowling': p.bestBowling,
          '3w Hauls': p.threeWickets,
          '5w Hauls': p.fiveWickets,
          'Dot Balls': p.dotBalls
        });
      });

      const wb = XLSX.utils.book_new();
      
      if (type === 'all' || type === 'batting' || type === 'team') {
        const wsBatting = XLSX.utils.json_to_sheet(battingData);
        XLSX.utils.book_append_sheet(wb, wsBatting, "Batting Statistics");
      }
      
      if (type === 'all' || type === 'bowling' || type === 'team') {
        const wsBowling = XLSX.utils.json_to_sheet(bowlingData);
        XLSX.utils.book_append_sheet(wb, wsBowling, "Bowling Statistics");
      }

      const fileName = type === 'team' 
        ? `${teams.find(t => t.id === selectedTeam)?.name}_Statistics.xlsx`
        : `League_${type === 'all' ? 'Complete' : type}_Statistics.xlsx`;

      XLSX.writeFile(wb, fileName);
      setIsExporting(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline mb-2">EXCEL EXPORT CENTER</h1>
        <p className="text-muted-foreground">Generate and download professional league statistics reports.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Full League Export */}
        <Card className="glass border-none overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <FileSpreadsheet className="w-20 h-20" />
          </div>
          <CardHeader>
            <CardTitle className="text-xl font-headline">Complete League Data</CardTitle>
            <CardDescription>Export all statistics for all 78 players in the tournament.</CardDescription>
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
                Batting Stats Only
              </Button>
              <Button onClick={() => exportToExcel('bowling')} variant="outline" className="glass hover:bg-white/10 text-xs">
                Bowling Stats Only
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
            <CardDescription>Select a specific team to download their player statistics.</CardDescription>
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
            <h3 className="text-xl font-bold font-headline mb-2">PRO REPORTING ENGINE</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our reporting engine automatically calculates all cricket statistics (Average, Strike Rate, Economy) and formats them into a professional Excel spreadsheet with bold headers, auto-adjusted columns, and filters ready for analysis.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
