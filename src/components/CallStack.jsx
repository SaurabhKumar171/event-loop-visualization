import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CallStack({ items, isActive }) {
  return (
    <Card className={`shadow-md transition-smooth ${
      isActive ? 'ring-2 ring-[hsl(var(--callstack))] shadow-glow' : ''
    }`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[hsl(var(--callstack))]/10">
              <Layers className="w-4 h-4 text-[hsl(var(--callstack))]" />
            </div>
            Call Stack
          </div>
          <Badge variant="outline" className="text-xs">
            {items.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 min-h-[200px] flex flex-col-reverse">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center h-[200px] text-muted-foreground text-sm"
              >
                Empty Stack
              </motion.div>
            ) : (
              items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="p-3 rounded-lg bg-[hsl(var(--callstack))]/10 border border-[hsl(var(--callstack))]/20"
                >
                  <div className="flex items-center justify-between">
                    <code className="text-sm font-medium text-[hsl(var(--callstack))]">
                      {item.name}
                    </code>
                    <Badge variant="secondary" className="text-xs">
                      {index === items.length - 1 ? 'Top' : `#${items.length - index}`}
                    </Badge>
                  </div>
                  {item.line && (
                    <div className="text-xs text-muted-foreground mt-1">
                      Line {item.line}
                    </div>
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