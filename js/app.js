// --- STATE GLOBALS ---
let counters = [];



// --- STATE PRIMITIVES ---
// INCREMENT COUNTER
function newDateStr() {
  return new Date().toISOString();
}

function interpretDateStr(str) {
  return new Date(str);
}

function Counter(name) {
  this.name = name;
  this.counts = [];
}

Counter.prototype.increment = function() {
  this.counts.push(newDateStr());
}

Counter.prototype.getDateObj = function(index) {
  return interpretDateStr(this.counts[index]);
}



// --- CONTROLLER ---
// ACTION GLOBAL MAPPING & DEFINITION
const ACTIONS = {
  "MAKE_COUNTER": function(args) {
    counters.push(new Counter(args.name));
  },
};

function Action(name, args) {
  this.name = name;
  this.args = args;
}

// STATE
let isProcessing = false;
let actionStack = [];

// INTERACTION SURFACE
function AddAction(name, args) {
  actionStack.push(new Action(name, args));
  ProcessActions();
}

// EXECUTION LOOP
async function ProcessActions() {
  if(isProcessing || actionStack.length === 0) return;
  
  isProcessing = true;

  try {
    while(actionStack.length > 0) {
      const curr = actionStack.shift();
      ACTIONS[curr.name](curr.args);
    }
  } finally {
    isProcessing = false;
    // should call update UI on its own debounce and each of the actions should keep a track of "dirty space" in the state so that the UI displayer can efficiently update the entirety efficiently in a single sweep of accumulated updates
  }
}


