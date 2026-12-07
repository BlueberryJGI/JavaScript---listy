const assert = require('assert').strict;
const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 }
  ]
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 }
  ]
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 }
  ]
};

const config4 = {
  fault: false,
  phases: []
};

/**
 * Runs trafic light sequence 
 *
 * @param {object} config - configuration of trafic light
 * @param {number} cycles - number of cycles to repeat trafic light sequence, integer.
 */
function runSequence(config,cycles){
  if(config.phases.length === 0){
    console.log("No phases found");
    return;
  }
  if(config.fault){
    console.log("Faulted phase!");
    return;
  }
  for (let i=0; i<cycles; i++){
    for (let j=0; j<3; j++){
      const phase = config.phases[j];
      if(phase.duration <= 0){
        console.log("Invalid phase detected");
      } else {
        console.log(`Switching to ${phase.color} for ${phase.duration} s`);
      }
    }
  }
}

/**
 * Generates timeline of changing light timestamps
 * 
 * @param {object} config - configuration of trafic light
 * @param {number} cycles - number of cycles to repeat trafic light sequence, integer.
 * @returns {Array} timeline containing timestamps of trafic light changes
 */
function generateTimeline(config,cycles){
  let cumulativeDuration = 0;
  const timelineArray = [];
  for (let i=0; i<cycles; i++){
    for (let j=0; j<3; j++){
      if (config.phases.length == 0){
        continue;
      }
      cumulativeDuration += config.phases[j].duration;
      timelineArray.push(cumulativeDuration);
    }
  }
  return timelineArray;
}

assert.deepEqual(generateTimeline(config1, 1), [5, 7, 11]);
assert.deepEqual(generateTimeline(config1, -1), []);
console.log("all tests passed")