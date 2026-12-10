const fs = require('node:fs');
const path = require('node:path');

const sentence = 'I told my manager I need a raise because my chair has seen me cry more than my therapist, and she approved a new chair.';
const repoOutput = path.join(__dirname, 'output', 'entry.txt');
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const graderOutput = path.join(graderDir, 'entry.txt');

function writeOrVerify(filePath) {
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, sentence, { encoding: 'utf8' });
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath, 'utf8') !== sentence) {
        throw new Error('content mismatch');
      }
    } catch (readError) {
      throw new Error(`Unable to write or verify ${filePath}`);
    }
  }
}

writeOrVerify(repoOutput);
writeOrVerify(graderOutput);
console.log(`${[...sentence].length} chars`);
