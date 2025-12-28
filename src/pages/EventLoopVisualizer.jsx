import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import CodeEditor from '@/components/CodeEditor';
import CallStack from '@/components/CallStack';
import WebAPIs from '@/components/WebAPIs';
import MicrotaskQueue from '@/components/MicrotaskQueue';
import CallbackQueue from '@/components/CallbackQueue';
import EventLoopIndicator from '@/components/EventLoopIndicator';
import ControlPanel from '@/components/ControlPanel';
import ExampleSelector from '@/components/ExampleSelector';
import Legend from '@/components/Legend';
import { codeExamples } from '@/data/codeExamples';
import { parseCode } from '@/utils/codeParser';
import { toast } from 'sonner';

export default function EventLoopVisualizer() {
  const [selectedExample, setSelectedExample] = useState('basic');
  const [code, setCode] = useState(codeExamples[0].code);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([]);
  
  // State for each component
  const [callStack, setCallStack] = useState([]);
  const [webAPIs, setWebAPIs] = useState([]);
  const [microtaskQueue, setMicrotaskQueue] = useState([]);
  const [callbackQueue, setCallbackQueue] = useState([]);
  const [loopPosition, setLoopPosition] = useState('idle');

  // Parse code and generate execution steps
  useEffect(() => {
    const executionSteps = parseCode(code);
    setSteps(executionSteps);
    setCurrentStep(0);
    resetVisualization();
  }, [code]);

  const resetVisualization = () => {
    setCallStack([]);
    setWebAPIs([]);
    setMicrotaskQueue([]);
    setCallbackQueue([]);
    setLoopPosition('idle');
    setIsPlaying(false);
    setCurrentStep(0);
  };

  // Execute current step
  useEffect(() => {
    if (currentStep < steps.length && steps[currentStep]) {
      const step = steps[currentStep];
      
      // Update visualization based on step action
      switch (step.action) {
        case 'push_stack':
          setCallStack(prev => [...prev, step.data]);
          setLoopPosition('stack');
          break;
        case 'pop_stack':
          setCallStack(prev => prev.slice(0, -1));
          break;
        case 'add_webapi':
          setWebAPIs(prev => [...prev, step.data]);
          setLoopPosition('webapi');
          break;
        case 'remove_webapi':
          setWebAPIs(prev => prev.filter(item => item.id !== step.data.id));
          break;
        case 'add_microtask':
          setMicrotaskQueue(prev => [...prev, step.data]);
          setLoopPosition('microtask');
          break;
        case 'remove_microtask':
          setMicrotaskQueue(prev => prev.slice(1));
          break;
        case 'add_callback':
          setCallbackQueue(prev => [...prev, step.data]);
          setLoopPosition('callback');
          break;
        case 'remove_callback':
          setCallbackQueue(prev => prev.slice(1));
          break;
        case 'check_queues':
          setLoopPosition('checking');
          break;
        default:
          break;
      }
    }
  }, [currentStep, steps]);

  // Auto-play logic
  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < steps.length) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev + 1 >= steps.length) {
            setIsPlaying(false);
            toast.success('Animation completed!');
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps.length, speed]);

  const handlePlayPause = () => {
    if (currentStep >= steps.length - 1) {
      resetVisualization();
      toast.info('Restarting animation');
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleReset = () => {
    resetVisualization();
    toast.info('Visualization reset');
  };

  const handleExampleChange = (exampleId) => {
    const example = codeExamples.find(ex => ex.id === exampleId);
    if (example) {
      setSelectedExample(exampleId);
      setCode(example.code);
      resetVisualization();
      toast.success(`Loaded: ${example.name}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Controls Section */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <ExampleSelector 
            examples={codeExamples}
            selectedExample={selectedExample}
            onExampleChange={handleExampleChange}
          />
          <ControlPanel
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onReset={handleReset}
            speed={speed}
            onSpeedChange={setSpeed}
            currentStep={currentStep}
            totalSteps={steps.length}
            canNext={currentStep < steps.length - 1}
            canPrevious={currentStep > 0}
          />
        </div>

        {/* Main Visualization Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Code Editor */}
          <div className="lg:col-span-1">
            <CodeEditor code={code} currentLine={steps[currentStep]?.line} />
          </div>

          {/* Visualization Components */}
          <div className="lg:col-span-2 space-y-6">
            {/* Call Stack and Web APIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <CallStack items={callStack} isActive={loopPosition === 'stack'} />
              <WebAPIs items={webAPIs} isActive={loopPosition === 'webapi'} />
            </div>

            {/* Event Loop Indicator */}
            <EventLoopIndicator position={loopPosition} />

            {/* Queues */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MicrotaskQueue items={microtaskQueue} isActive={loopPosition === 'microtask'} />
              <CallbackQueue items={callbackQueue} isActive={loopPosition === 'callback'} />
            </div>
          </div>
        </div>

        {/* Legend */}
        <Legend />
      </main>
    </div>
  );
}