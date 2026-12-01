// index.js
function parseArgs(argv) {
  const nameIndex = argv.indexOf('--name');
  const name = (nameIndex !== -1 && argv[nameIndex + 1]) ? argv[nameIndex + 1] : 'World';
  return { name };
}

function main(argv = process.argv.slice(2)) {
  const { name } = parseArgs(argv);
  console.log(`Orchestrator smoke test OK, ${name}!`);
}

if (require.main === module) {
  main();
}

module.exports = { main, parseArgs };