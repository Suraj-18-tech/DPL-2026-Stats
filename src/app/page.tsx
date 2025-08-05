import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, BarChart, Package, BotMessageSquare } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline">NovaTech</span>
        </Link>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost">
            <Link href="/login">
              Login
            </Link>
          </Button>
          <Button asChild>
            <Link href="/signup">
              Sign Up <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section 
          className="relative text-center py-20 md:py-32 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://placehold.co/1920x1080.png')" }}
          data-ai-hint="technology abstract"
        >
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight mb-4 text-white">
              Streamline Your Material Management
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
              NovaTech provides a comprehensive suite of tools to track material inflow, outflow, and stock levels with intelligent, AI-powered insights.
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Go to Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="bg-secondary/50 py-20 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Core Features</h2>
              <p className="text-muted-foreground mt-2">Everything you need in one platform.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                    <BarChart className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Stock Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Visualize current stock levels, track inflows and outflows, and monitor material usage in real-time.</p>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                    <Package className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Invoice Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Keep track of all your purchase invoices, manage vendors, and monitor payment statuses effortlessly.</p>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                    <BotMessageSquare className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Intelligent Restock</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Leverage AI to get smart restock suggestions, ensuring you never run out of critical materials.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NovaTech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
