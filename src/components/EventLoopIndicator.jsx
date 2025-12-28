import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, RefreshCw } from 'lucide-react';

export default function EventLoopIndicator({ position }) {
  const getPositionInfo = () => {
    switch (position) {
      case 'stack':
        return { label: 'Executing from Call Stack', color: 'hsl(var(--callstack))' };
      case 'webapi':
        return { label: 'Processing Web API', color: 'hsl(var(--webapi))' };
      case 'microtask':
        return { label: 'Processing Microtask Queue', color: 'hsl(var(--microtask))' };
      case 'callback':
        return { label: 'Processing Callback Queue', color: 'hsl(var(--callback))' };
      case 'checking':
        return { label: 'Event Loop Checking Queues', color: 'hsl(var(--primary))' };
      default:
        return { label: 'Event Loop Idle', color: 'hsl(var(--muted-foreground))' };
    }
  };

  const { label, color } = getPositionInfo();

  return (
    <Card className="bg-gradient-to-r from-card via-primary/5 to-card shadow-md">
      <CardContent className="py-4">
        <div className="flex items-center justify-center gap-4">
          <motion.div
            animate={{ rotate: position === 'checking' ? 360 : 0 }}
            transition={{ duration: 2, repeat: position === 'checking' ? Infinity : 0, ease: 'linear' }}
          >
            <RefreshCw 
              className="w-6 h-6" 
              style={{ color }}
            />
          </motion.div>
          
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowRight className="w-5 h-5 text-primary" />
            </motion.div>
            
            <div>
              <p className="text-sm font-medium" style={{ color }}>
                {label}
              </p>
              <p className="text-xs text-muted-foreground">
                Event Loop continuously monitors queues
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}