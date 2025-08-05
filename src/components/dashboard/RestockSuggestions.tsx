"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { generateRestockSuggestions } from "@/ai/flows/generate-restock-suggestions";
import { materials } from "@/lib/data";
import { Bot, Loader2 } from "lucide-react";
import type { GenerateRestockSuggestionsInput } from "@/ai/flows/generate-restock-suggestions";
import { useToast } from "@/hooks/use-toast";

export function RestockSuggestions() {
  const [isLoading, setIsLoading] = useState(false);
  const [restockList, setRestockList] = useState("");
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setRestockList("");
    try {
      // For this demo, we'll use the top 5 materials from our mock data.
      // In a real app, you might determine this based on usage frequency.
      const topMaterials: GenerateRestockSuggestionsInput['topMaterials'] = materials.slice(0, 5).map(m => ({
        name: m.name,
        currentStock: m.stock,
        threshold: m.threshold,
        unit: m.unit,
      }));
      
      const result = await generateRestockSuggestions({ topMaterials });
      
      if (result.restockList.trim()) {
        setRestockList(result.restockList);
      } else {
        setRestockList("All top materials are currently above their restock thresholds. No suggestions at this time.");
      }

    } catch (error) {
      console.error("Error generating restock suggestions:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate restock suggestions. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6" />
            AI-Powered Restock Helper
          </CardTitle>
          <CardDescription>
            Analyze stock levels for the top five materials and get a prioritized purchase list to avoid shortages.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Restock Suggestions"
            )}
          </Button>
        </CardContent>
      </Card>
      
      {(isLoading || restockList) && (
        <Card>
          <CardHeader>
            <CardTitle>Restock Purchase List</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <p>The AI is analyzing your inventory... please wait.</p>
              </div>
            ) : (
              <pre className="p-4 bg-secondary rounded-md text-secondary-foreground whitespace-pre-wrap font-code text-sm">
                {restockList}
              </pre>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
