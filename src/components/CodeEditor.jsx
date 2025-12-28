import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code } from 'lucide-react';

export default function CodeEditor({ code, currentLine }) {
  const lines = code.split('\n');

  return (
    <Card className="h-full shadow-md transition-smooth hover:shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Code className="w-4 h-4 text-primary" />
          </div>
          JavaScript Code
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="code-block overflow-x-auto max-h-[500px] overflow-y-auto">
          {lines.map((line, index) => (
            <motion.div
              key={index}
              className={`flex gap-4 py-1 px-2 rounded transition-smooth ${
                currentLine === index + 1 
                  ? 'bg-primary/20 border-l-2 border-primary' 
                  : 'hover:bg-muted/10'
              }`}
              initial={false}
              animate={{
                backgroundColor: currentLine === index + 1 
                  ? 'hsl(var(--primary) / 0.2)' 
                  : 'transparent'
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-muted-foreground select-none w-8 text-right flex-shrink-0">
                {index + 1}
              </span>
              <code className="flex-1">{line || ' '}</code>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}