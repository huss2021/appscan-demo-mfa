// demo-scan-test.js: scratch file for the SAST demo. Not used by server.js.
const DEMO_RUN = 2; // increment this number on each push

// Intentionally vulnerable for the demo: SQL built by string concatenation
function demoQuery(userInput) {
  return "SELECT * FROM users WHERE email = '" + userInput + "' -- run " + DEMO_RUN;
}

module.exports = { demoQuery };