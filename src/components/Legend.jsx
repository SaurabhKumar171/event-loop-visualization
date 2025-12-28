import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Legend() {
  const items = [
    { name: 'Call Stack', color: 'hsl(var(--callstack))', desc: 'Tracks function execution (LIFO)' },
    { name: 'Web APIs', color: 'hsl(var(--webapi))', desc: 'Browser APIs handling async operations' },
    { name: 'Microtask Queue', color: 'hsl(var(--microtask))', desc: 'High priority (Promises, queueMicrotask)' },
    { name: 'Callback Queue', color: 'hsl(var(--callback))', desc: 'Macrotasks (setTimeout, setInterval, I/O)' },
  ];

  return (
    <Card className="shadow-md bg-muted/30">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Info className="w-4 h-4" />
          How It Works
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.name} className="flex items-start gap-3">
              <div 
                className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 rounded-lg bg-card border border-border">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Event Loop Rule:</span> The event loop continuously 
            checks if the call stack is empty. When empty, it first processes all microtasks, then takes one 
            macrotask from the callback queue and pushes it to the call stack.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}