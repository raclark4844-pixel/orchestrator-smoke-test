// index.js
function main() {
  console.log('Orchestrator smoke test OK');
}

if (require.main === module) {
  main();
}

module.exports = { main };