import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { players, teams } from "@/lib/data";
import { Users, Trophy, Star, Target } from "lucide-react";

export function StatCards() {
  const totalPlayers = players.length;
  const totalTeams = teams.length;
  const totalRuns = players.reduce((acc, p) => acc + p.runs, 0);
  const totalWickets = players.reduce((acc, p) => acc + p.wickets, 0);
  
  const stats = [
    {
      title: "Total Players",
      value: totalPlayers,
      icon: <Users className="h-6 w-6 text-primary" />,
    },
    {
      title: "Total Teams",
      value: totalTeams,
      icon: <Trophy className="h-6 w-6 text-orange-500" />,
    },
    {
      title: "Tournament Runs",
      value: totalRuns,
      icon: <Star className="h-6 w-6 text-yellow-500" />,
    },
    {
      title: "Tournament Wickets",
      value: totalWickets,
      icon: <Target className="h-6 w-6 text-red-500" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="glass border-none hover:bg-white/5 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline">
              {stat.value.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
