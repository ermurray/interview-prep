// Loads a solution file from prep-questions-3/<section>/<name>.ts.
// Set SOLUTIONS_DIR to point the tests at a different folder with the same layout
// (<section>/<name>.ts, or .js).
//
// T is the question file's module type, so the loaded functions keep their types in the tests:
//   const { fn } = await load<typeof import('../../prep-questions-3/basic/x.ts')>('basic', 'x');
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.SOLUTIONS_DIR
  ? path.resolve(process.env.SOLUTIONS_DIR)
  : path.join(here, '..', '..', 'prep-questions-3');

const load = async <T>(section: string, name: string): Promise<T> => {
  const base = path.join(ROOT, section, name);
  const file = fs.existsSync(`${base}.ts`) ? `${base}.ts` : `${base}.js`;
  return (await import(pathToFileURL(file).href)) as T;
};

export default load;
