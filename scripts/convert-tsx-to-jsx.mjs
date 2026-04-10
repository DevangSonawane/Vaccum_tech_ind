import fs from 'node:fs/promises';
import path from 'node:path';
import * as ts from 'typescript';

const repoRoot = process.cwd();
const srcRoot = path.join(repoRoot, 'src');

async function listFilesRecursively(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await listFilesRecursively(fullPath)));
      continue;
    }
    results.push(fullPath);
  }

  return results;
}

function rewriteImportSpecifiers(outputText) {
  // Convert explicit ".tsx" specifiers to ".jsx" so imports keep working after renames.
  return outputText.replace(/\.tsx(['"])/g, '.jsx$1');
}

async function main() {
  const allFiles = await listFilesRecursively(srcRoot);
  const tsxFiles = allFiles.filter((f) => f.endsWith('.tsx'));

  if (tsxFiles.length === 0) {
    console.log('No .tsx files found under src/.');
    return;
  }

  let converted = 0;
  for (const filePath of tsxFiles) {
    const input = await fs.readFile(filePath, 'utf8');
    const result = ts.transpileModule(input, {
      fileName: filePath,
      compilerOptions: {
        jsx: ts.JsxEmit.Preserve,
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        isolatedModules: true,
        sourceMap: false,
        inlineSourceMap: false,
        inlineSources: false,
      },
      reportDiagnostics: true,
    });

    const diagnostics = result.diagnostics ?? [];
    const hasError = diagnostics.some((d) => d.category === ts.DiagnosticCategory.Error);
    if (hasError) {
      const message = diagnostics
        .map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))
        .join('\n');
      throw new Error(`Failed to transpile ${path.relative(repoRoot, filePath)}:\n${message}`);
    }

    const outPath = filePath.replace(/\.tsx$/, '.jsx');
    const output = rewriteImportSpecifiers(result.outputText).replace(/\s*$/, '\n');
    await fs.writeFile(outPath, output, 'utf8');
    await fs.unlink(filePath);
    converted += 1;
  }

  console.log(`Converted ${converted} file(s) from .tsx -> .jsx under src/.`);
}

main().catch((err) => {
  console.error(err?.stack || String(err));
  process.exitCode = 1;
});

