import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Timer } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useEffect, useState } from 'react';

export default function WebAPIs({ items, isActive }) {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const intervals = {};
    items.forEach(item => {
      if (item.duration) {
        intervals[item.id] = setInterval(() => {
          setProgress(prev => {
            const current = prev[item.id] || 0;
            if (current >= 100) {
              clearInterval(intervals[item.id]);
              return prev;
            }
            return { ...prev, [item.id]: current + (100 / (item.duration / 100)) };
          });
        }, 100);
      }
    });

    return () => {
      Object.values(intervals).forEach(clearInterval);
    };
  }, [items]);

  return (
    <Card className={`shadow-md transition-smooth ${
      isActive ? 'ring-2 ring-[hsl(var(--webapi))] shadow-glow' : ''
    }`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[hsl(var(--webapi))]/10">
              <Globe className="w-4 h-4 text-[hsl(var(--webapi))]/80" />
            </div>
            Web APIs
          </div>
          <Badge variant="outline" className="text-xs">
            {items.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 min-h-[200px]">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center h-[200px] text-muted-foreground text-sm"
              >
                No Pending APIs
              </motion.div>
            ) : (
              items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="p-3 rounded-lg bg-[hsl(var(--webapi))]/10 border border-[hsl(var(--webapi))]/20"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Timer className="w-3.5 h-3.5 text-[hsl(var(--webapi))]/80" />
                      <code className="text-sm font-medium text-foreground">
                        {item.name}
                      </code>
                    </div>
                    {item.duration && (
                      <Badge variant="secondary" className="text-xs">
                        {item.duration}ms
                      </Badge>
                    )}
                  </div>
                  {item.duration && (
                    <Progress 
                      value={progress[item.id] || 0} 
                      className="h-1.5"
                    />
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}