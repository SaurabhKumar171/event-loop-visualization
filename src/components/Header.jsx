import { motion } from "framer-motion";
import { Activity, Github } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur-md opacity-50"
              />
              <div className="relative bg-gradient-to-br from-primary to-secondary p-2.5 rounded-full">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold gradient-text">
                Event Loop Visualizer
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                Understanding JavaScript's Async Execution
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
