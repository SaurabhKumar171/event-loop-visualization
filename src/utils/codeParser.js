// Simple code parser to generate execution steps
// This is a mock parser for demonstration purposes

let stepId = 0;

export function parseCode(code) {
  stepId = 0;
  const steps = [];
  const lines = code.split('\n');
  
  // Add initial step
  steps.push({
    id: stepId++,
    action: 'push_stack',
    data: { id: 'main', name: 'main()', line: 1 },
    line: 1
  });

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    const lineNum = index + 1;

    // Skip empty lines and comments
    if (!trimmed || trimmed.startsWith('//')) return;

    // console.log statements
    if (trimmed.includes('console.log')) {
      const match = trimmed.match(/console\.log\(['"](.*?)['"]\)/);
      if (match) {
        steps.push({
          id: stepId++,
          action: 'push_stack',
          data: { id: `log-${stepId}`, name: `console.log('${match[1]}')`, line: lineNum },
          line: lineNum
        });
        steps.push({
          id: stepId++,
          action: 'pop_stack',
          data: {},
          line: lineNum
        });
      }
    }

    // setTimeout
    if (trimmed.includes('setTimeout')) {
      const delayMatch = trimmed.match(/setTimeout.*?(\d+)/);
      const delay = delayMatch ? parseInt(delayMatch[1]) : 0;
      
      steps.push({
        id: stepId++,
        action: 'push_stack',
        data: { id: `setTimeout-${stepId}`, name: 'setTimeout()', line: lineNum },
        line: lineNum
      });
      
      steps.push({
        id: stepId++,
        action: 'add_webapi',
        data: { 
          id: `timer-${stepId}`, 
          name: `Timer (${delay}ms)`, 
          duration: Math.max(delay, 100),
          line: lineNum 
        },
        line: lineNum
      });
      
      steps.push({
        id: stepId++,
        action: 'pop_stack',
        data: {},
        line: lineNum
      });
      
      // After delay, move to callback queue
      steps.push({
        id: stepId++,
        action: 'remove_webapi',
        data: { id: `timer-${stepId - 3}` },
        line: lineNum
      });
      
      steps.push({
        id: stepId++,
        action: 'add_callback',
        data: { id: `cb-${stepId}`, name: 'setTimeout callback', line: lineNum },
        line: lineNum
      });
    }

    // Promise
    if (trimmed.includes('Promise.resolve()') || trimmed.includes('.then(')) {
      if (trimmed.includes('Promise.resolve()')) {
        steps.push({
          id: stepId++,
          action: 'push_stack',
          data: { id: `promise-${stepId}`, name: 'Promise.resolve()', line: lineNum },
          line: lineNum
        });
        
        steps.push({
          id: stepId++,
          action: 'pop_stack',
          data: {},
          line: lineNum
        });
      }
      
      if (trimmed.includes('.then(')) {
        steps.push({
          id: stepId++,
          action: 'add_microtask',
          data: { id: `microtask-${stepId}`, name: '.then() callback', line: lineNum },
          line: lineNum
        });
      }
    }

    // async/await
    if (trimmed.includes('async function') || trimmed.includes('await')) {
      const funcMatch = trimmed.match(/async function (\w+)/);
      if (funcMatch) {
        steps.push({
          id: stepId++,
          action: 'push_stack',
          data: { id: `async-${stepId}`, name: `${funcMatch[1]}()`, line: lineNum },
          line: lineNum
        });
      }
      
      if (trimmed.includes('await')) {
        steps.push({
          id: stepId++,
          action: 'add_microtask',
          data: { id: `await-${stepId}`, name: 'await continuation', line: lineNum },
          line: lineNum
        });
      }
    }
  });

  // Process queues
  steps.push({
    id: stepId++,
    action: 'check_queues',
    data: {},
    line: null
  });
  
  // Pop main from stack
  steps.push({
    id: stepId++,
    action: 'pop_stack',
    data: {},
    line: null
  });

  // Process microtasks (they have higher priority)
  const microtaskCount = steps.filter(s => s.action === 'add_microtask').length;
  for (let i = 0; i < microtaskCount; i++) {
    steps.push({
      id: stepId++,
      action: 'remove_microtask',
      data: {},
      line: null
    });
    
    steps.push({
      id: stepId++,
      action: 'push_stack',
      data: { id: `exec-micro-${i}`, name: 'Execute microtask', line: null },
      line: null
    });
    
    steps.push({
      id: stepId++,
      action: 'pop_stack',
      data: {},
      line: null
    });
  }

  // Process callbacks
  const callbackCount = steps.filter(s => s.action === 'add_callback').length;
  for (let i = 0; i < callbackCount; i++) {
    steps.push({
      id: stepId++,
      action: 'check_queues',
      data: {},
      line: null
    });
    
    steps.push({
      id: stepId++,
      action: 'remove_callback',
      data: {},
      line: null
    });
    
    steps.push({
      id: stepId++,
      action: 'push_stack',
      data: { id: `exec-cb-${i}`, name: 'Execute callback', line: null },
      line: null
    });
    
    steps.push({
      id: stepId++,
      action: 'pop_stack',
      data: {},
      line: null
    });
  }

  return steps;
}