#!/usr/bin/env node
// Fails if any question file has an answer in it, so `main` only ever holds unanswered questions.
//
// A question file is "unanswered" when every function and method body is empty apart from
// comments and the stub's `throw new Error('Not implemented');`:
//
//   const name = (A: number[], K: number): number[] => {
//     // your solution here
//     throw new Error('Not implemented');
//   };
//
// Also allowed: types (type aliases, interfaces, `declare global`), class field declarations
// without a value, the `export { ... };` line, and scaffolding that is part of the question when
// its first line ends with a `// provided` comment.
//
// Usage: node scripts/check-unanswered.ts            (checks every prep-questions*/**/*.ts)
//        node scripts/check-unanswered.ts file.ts ...  (checks just these files)
// Needs `npm install` (it parses the files with the TypeScript compiler).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const questionFiles = (): string[] =>
  fs
    .readdirSync(ROOT)
    .filter((d) => /^prep-questions(-\d+)?$/.test(d))
    .flatMap((d) =>
      fs
        .readdirSync(path.join(ROOT, d), { recursive: true, encoding: 'utf8' })
        .map((f) => path.join(ROOT, d, f)),
    )
    .filter((f) => f.endsWith('.ts'))
    .sort();

const isStubThrow = (statement: ts.Statement): boolean =>
  ts.isThrowStatement(statement) &&
  statement.expression.getText().replace(/\s+/g, '') === "newError('Notimplemented')";

const isEmptyBody = (body: ts.ConciseBody | undefined): boolean =>
  body !== undefined &&
  ts.isBlock(body) &&
  (body.statements.length === 0 ||
    (body.statements.length === 1 && isStubThrow(body.statements[0])));

type FunctionLike =
  | ts.ArrowFunction
  | ts.FunctionExpression
  | ts.FunctionDeclaration
  | ts.MethodDeclaration
  | ts.ConstructorDeclaration
  | ts.AccessorDeclaration;

// Returns a reason string if the file looks answered, or null if it is a clean stub.
const findAnswer = (file: string, source: string): string | null => {
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const sourceLines = source.split('\n');
  const lineOf = (node: ts.Node): number =>
    sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
  const isProvided = (node: ts.Node): boolean =>
    /\/\/\s*provided\b/.test(sourceLines[lineOf(node) - 1] ?? '');
  const checkFunction = (fn: FunctionLike): string | null =>
    isEmptyBody(fn.body) ? null : `line ${lineOf(fn)}: function body is not empty`;
  const unexpected = (node: ts.Node): string =>
    `line ${lineOf(node)}: unexpected code "${node.getText(sf).slice(0, 60)}"`;

  for (const statement of sf.statements) {
    if (isProvided(statement)) continue;
    if (
      ts.isTypeAliasDeclaration(statement) ||
      ts.isInterfaceDeclaration(statement) ||
      ts.isModuleDeclaration(statement) ||
      (ts.isExportDeclaration(statement) && !statement.moduleSpecifier)
    ) {
      continue;
    }
    let reason: string | null = null;
    if (ts.isFunctionDeclaration(statement)) {
      reason = checkFunction(statement);
    } else if (ts.isVariableStatement(statement)) {
      for (const decl of statement.declarationList.declarations) {
        const init = decl.initializer;
        if (init && (ts.isArrowFunction(init) || ts.isFunctionExpression(init))) {
          reason ??= checkFunction(init);
        } else {
          reason ??= unexpected(decl);
        }
      }
    } else if (ts.isClassDeclaration(statement)) {
      for (const member of statement.members) {
        if (isProvided(member)) continue;
        if (
          ts.isMethodDeclaration(member) ||
          ts.isConstructorDeclaration(member) ||
          ts.isGetAccessorDeclaration(member) ||
          ts.isSetAccessorDeclaration(member)
        ) {
          reason ??= checkFunction(member);
        } else if (ts.isPropertyDeclaration(member) && member.initializer) {
          reason ??= `line ${lineOf(member)}: class field has a value`;
        }
      }
    } else {
      reason = unexpected(statement);
    }
    if (reason) return reason;
  }
  return null;
};

const files =
  process.argv.length > 2 ? process.argv.slice(2).map((f) => path.resolve(f)) : questionFiles();
const answered = files
  .map((f) => ({ f, reason: findAnswer(f, fs.readFileSync(f, 'utf8')) }))
  .filter((r) => r.reason);

if (answered.length) {
  console.error(
    'These question files contain answers. Answers belong on the `practice` branch, not `main`:\n',
  );
  for (const { f, reason } of answered) console.error(`  ${path.relative(ROOT, f)}  (${reason})`);
  process.exit(1);
}
console.log(`OK: ${files.length} question files, all unanswered.`);
