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
      ACTIONS_REFLECTION[curr.name](curr.args); // UI dirty tracking
    }
  } finally {
    isProcessing = false;
    UpdateUI();
  }
}



// --- DISPLAYER ---
// HELPERS
function mkReflObj(content) {
  return { dirty: true, content: content };
}

// ACTION GLOBAL REFLECTION MAPPING & DEFINITION
const ACTIONS_REFLECTION = {
  "MAKE_COUNTER": function(args) {
    dirtinessRecord.get("counters").content.push(mkReflObj(null));
  },
};

// STATE
let isUpdating = false;
let dirtinessRecord = new Map();
dirtinessRecord.set("counters", mkReflObj([])); 

// UPDATE LOOP
async function UpdateUI() {
  if(isUpdating) return;

  isUpdating = true;

  try {
    // perhaps connecting into the page-specific update capabilities(function)?
  } finally {
    isUpdating = false;
  }
}
