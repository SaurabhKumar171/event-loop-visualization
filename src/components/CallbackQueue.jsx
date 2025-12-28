import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ListOrdered } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CallbackQueue({ items, isActive }) {
  return (
    <Card className={`shadow-md transition-smooth ${
      isActive ? 'ring-2 ring-[hsl(var(--callback))] shadow-glow' : ''
    }`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[hsl(var(--callback))]/10">
              <ListOrdered className="w-4 h-4 text-[hsl(var(--callback))]" />
            </div>
            Callback Queue
          </div>
          <Badge variant="outline" className="text-xs">
            {items.length}
          </Badge>
        </CardTitle>
        <p className="text-xs text-muted-foreground mt-1">Macrotasks (setTimeout, etc.)</p>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 min-h-[120px] overflow-x-auto pb-2">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center w-full text-muted-foreground text-sm"
              >
                Empty Queue
              </motion.div>
            ) : (
              items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 p-3 rounded-lg bg-[hsl(var(--callback))]/10 border border-[hsl(var(--callback))]/20 min-w-[140px]"
                >
                  <div className="flex flex-col gap-2">
                    <Badge variant="secondary" className="text-xs w-fit">
                      #{index + 1}
                    </Badge>
                    <code className="text-xs font-medium text-[hsl(var(--callback))]">
                      {item.name}
                    </code>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}