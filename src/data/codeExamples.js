export const codeExamples = [
  {
    id: 'basic',
    name: 'Basic Example',
    description: 'Simple sync and async execution',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('Promise');
  });

console.log('End');`
  },
  {
    id: 'promises',
    name: 'Promise Chain',
    description: 'Multiple promises and microtasks',
    code: `console.log('Start');

Promise.resolve()
  .then(() => {
    console.log('Promise 1');
    return Promise.resolve();
  })
  .then(() => {
    console.log('Promise 2');
  });

Promise.resolve()
  .then(() => {
    console.log('Promise 3');
  });

console.log('End');`
  },
  {
    id: 'mixed',
    name: 'Mixed Operations',
    description: 'Timeouts, promises, and sync code',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout 1');
}, 1000);

setTimeout(() => {
  console.log('Timeout 2');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('Promise 1');
  })
  .then(() => {
    console.log('Promise 2');
  });

console.log('Middle');

setTimeout(() => {
  console.log('Timeout 3');
}, 500);

console.log('End');`
  },
  {
    id: 'nested',
    name: 'Nested Callbacks',
    description: 'Callbacks within callbacks',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout 1');
  
  Promise.resolve()
    .then(() => {
      console.log('Promise in Timeout');
    });
    
  setTimeout(() => {
    console.log('Nested Timeout');
  }, 0);
}, 0);

Promise.resolve()
  .then(() => {
    console.log('Promise 1');
  });

console.log('End');`
  },
  {
    id: 'async-await',
    name: 'Async/Await',
    description: 'Modern async patterns',
    code: `console.log('Start');

async function fetchData() {
  console.log('Fetching...');
  
  const data = await Promise.resolve('Data');
  console.log(data);
  
  return 'Done';
}

fetchData().then((result) => {
  console.log(result);
});

console.log('End');`
  },
  {
    id: 'priority',
    name: 'Queue Priority',
    description: 'Demonstrating microtask vs macrotask priority',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Macrotask 1');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('Microtask 1');
  });

setTimeout(() => {
  console.log('Macrotask 2');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('Microtask 2');
  });

console.log('End');

// Microtasks run before macrotasks!`
  }
];