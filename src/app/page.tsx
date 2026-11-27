
'use client';

import { teams } from '@/lib/data';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trophy, Users, TrendingUp, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-headline mb-6 tracking-tight">
              CRICKET <span className="gradient-text">PREMIER LEAGUE</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The ultimate destination for professional cricket statistics, tournament management, and real-time player analytics.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/dashboard" className="px-8 py-3 bg-primary rounded-full font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                View Dashboard
              </Link>
              <Link href="/stats/batting" className="px-8 py-3 glass rounded-full font-semibold hover:bg-white/10 transition-all">
                All Statistics
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="container mx-auto px-4 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-headline mb-2">PARTICIPATING TEAMS</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teams.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={`/dashboard/teams/${team.id}`}>
                <div className={`glass-card p-8 rounded-2xl relative overflow-hidden group border-t-4 border-t-${team.color}`}>
                  <div className={`absolute -right-4 -top-4 text-8xl opacity-10 group-hover:scale-125 transition-transform duration-500`}>
                    {team.logo}
                  </div>
                  
                  <div className="relative z-10">
                    <div className="text-4xl mb-4">{team.logo}</div>
                    <h3 className="text-2xl font-bold font-headline mb-6">{team.name}</h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Runs</p>
                        <p className="text-xl font-bold">{team.totalRuns}</p>
                      </div>
                      <div className="bg-white/5 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Wickets</p>
                        <p className="text-xl font-bold">{team.totalWickets}</p>
                      </div>
                      <div className="bg-white/5 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Matches</p>
                        <p className="text-xl font-bold">{team.matchesPlayed}</p>
                      </div>
                      <div className="bg-white/5 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Players</p>
                        <p className="text-xl font-bold">13</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center text-sm font-semibold text-primary group-hover:translate-x-2 transition-transform">
                    View Team Dashboard <TrendingUp className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Overview */}
      <section className="bg-white/5 py-20">
        <div className="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <Trophy className="w-10 h-10 text-primary mx-auto mb-4" />
            <p className="text-4xl font-bold mb-1">78</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Players</p>
          </div>
          <div>
            <Users className="w-10 h-10 text-secondary mx-auto mb-4" />
            <p className="text-4xl font-bold mb-1">6</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Teams</p>
          </div>
          <div>
            <TrendingUp className="w-10 h-10 text-orange-500 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-1">150+</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Matches</p>
          </div>
          <div>
            <Shield className="w-10 h-10 text-green-500 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-1">9k+</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Total Runs</p>
          </div>
        </div>
      </section>
    </div>
  );
}
