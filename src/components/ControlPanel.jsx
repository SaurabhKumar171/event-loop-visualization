import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

export default function ControlPanel({
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
  onReset,
  speed,
  onSpeedChange,
  currentStep,
  totalSteps,
  canNext,
  canPrevious
}) {
  return (
    <Card className="shadow-md">
      <CardContent className="py-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          {/* Playback Controls */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={onPrevious}
              disabled={!canPrevious}
              className="transition-smooth"
            >
              <SkipBack className="w-4 h-4" />
            </Button>
            
            <Button
              size="icon"
              onClick={onPlayPause}
              className="bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-smooth"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={onNext}
              disabled={!canNext}
              className="transition-smooth"
            >
              <SkipForward className="w-4 h-4" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={onReset}
              className="transition-smooth"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3 flex-1 min-w-[200px]">
            <Badge variant="secondary" className="text-xs whitespace-nowrap">
              Step {currentStep + 1} / {totalSteps}
            </Badge>
            <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-secondary"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Speed Control */}
          <div className="flex items-center gap-3 min-w-[150px]">
            <span className="text-xs text-muted-foreground whitespace-nowrap">Speed:</span>
            <Slider
              value={[speed]}
              onValueChange={(value) => onSpeedChange(value[0])}
              min={0.5}
              max={3}
              step={0.5}
              className="flex-1"
            />
            <Badge variant="outline" className="text-xs w-12 justify-center">
              {speed}x
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}