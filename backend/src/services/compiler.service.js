import fs from "fs";
import path from "path";
import { exec } from "child_process";
import { promisify } from "util";
import { v4 as uuid } from "uuid";

const execAsync = promisify(exec);

const tempDir = path.join(process.cwd(), "temp");
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

const EXEC_TIMEOUT_MS = 10_000; // kill runaway programs after 10s
const MAX_BUFFER = 1024 * 1024; // 1MB stdout/stderr cap

function cleanup(paths) {
  for (const p of paths) {
    try {
      if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
    } catch {
      // best-effort cleanup, ignore failures
    }
  }
}

function toResult(stdout) {
  return { success: true, output: stdout || "" };
}

// `phase` is "compile" or "run" so the error message tells you which half
// of the process actually got stuck / failed — this matters a lot on
// Windows where a slow/misconfigured toolchain and an infinite loop in the
// user's own code both surface the same way otherwise.
function toError(err, phase) {
  if (err.killed) {
    return {
      success: false,
      error:
        phase === "compile"
          ? "Compilation timed out. This usually means the compiler command itself hung — " +
            "check that it runs instantly from a plain terminal (e.g. `g++ --version`), and " +
            "that nothing (antivirus, a Windows Store app-execution alias, WSL prompt) is " +
            "intercepting it."
          : "Execution timed out (possible infinite loop).",
    };
  }

  // On Windows, a command that isn't on PATH doesn't throw ENOENT through a
  // shell — it prints something like "'g++' is not recognized..." to stderr
  // instead, so surface stderr/message as-is; it's usually self-explanatory.
  return {
    success: false,
    error: err.stderr || err.message || `${phase === "compile" ? "Compilation" : "Execution"} failed`,
  };
}

async function run(cmd, opts, phase) {
  try {
    return await execAsync(cmd, {
      timeout: EXEC_TIMEOUT_MS,
      maxBuffer: MAX_BUFFER,
      ...opts,
    });
  } catch (err) {
    throw { ...toError(err, phase), _isCompilerError: true };
  }
}

function isCompilerError(x) {
  return x && x._isCompilerError;
}

// ---------------- C / C++ ----------------

async function runCompiled(compiler, sourceExt, code, input) {
  const id = uuid();
  const srcPath = path.join(tempDir, `${id}.${sourceExt}`);
  const exePath = path.join(
    tempDir,
    `${id}${process.platform === "win32" ? ".exe" : ".out"}`,
  );
  const inputPath = path.join(tempDir, `${id}.stdin.txt`);

  fs.writeFileSync(srcPath, code);
  fs.writeFileSync(inputPath, input);

  try {
    await run(`${compiler} "${srcPath}" -o "${exePath}"`, {}, "compile");
    const { stdout } = await run(`"${exePath}" < "${inputPath}"`, {}, "run");
    return toResult(stdout);
  } catch (err) {
    if (isCompilerError(err)) return err;
    throw err;
  } finally {
    cleanup([srcPath, exePath, inputPath]);
  }
}

export const compileCpp = (code, input = "") => runCompiled("g++", "cpp", code, input);
export const compileC = (code, input = "") => runCompiled("gcc", "c", code, input);

// ---------------- Python ----------------

export async function compilePython(code, input = "") {
  const id = uuid();
  const srcPath = path.join(tempDir, `${id}.py`);
  const inputPath = path.join(tempDir, `${id}.stdin.txt`);

  fs.writeFileSync(srcPath, code);
  fs.writeFileSync(inputPath, input);

  const runner = process.platform === "win32" ? "python" : "python3";

  try {
    const { stdout } = await run(`${runner} "${srcPath}" < "${inputPath}"`, {}, "run");
    return toResult(stdout);
  } catch (err) {
    if (isCompilerError(err)) return err;
    throw err;
  } finally {
    cleanup([srcPath, inputPath]);
  }
}

// ---------------- JavaScript (Node) ----------------

export async function compileJavaScript(code, input = "") {
  const id = uuid();
  const srcPath = path.join(tempDir, `${id}.js`);
  const inputPath = path.join(tempDir, `${id}.stdin.txt`);

  fs.writeFileSync(srcPath, code);
  fs.writeFileSync(inputPath, input);

  try {
    const { stdout } = await run(`node "${srcPath}" < "${inputPath}"`, {}, "run");
    return toResult(stdout);
  } catch (err) {
    if (isCompilerError(err)) return err;
    throw err;
  } finally {
    cleanup([srcPath, inputPath]);
  }
}

// ---------------- Java ----------------
// javac requires the file to be named after the public class, so we detect
// (or default) the class name and compile/run inside an isolated temp dir.

export async function compileJava(code, input = "") {
  const id = uuid();
  const jobDir = path.join(tempDir, id);
  fs.mkdirSync(jobDir, { recursive: true });

  const match = code.match(/public\s+class\s+([A-Za-z_$][A-Za-z0-9_$]*)/);
  const className = match ? match[1] : "Main";

  const srcPath = path.join(jobDir, `${className}.java`);
  const inputPath = path.join(jobDir, "stdin.txt");

  fs.writeFileSync(srcPath, code);
  fs.writeFileSync(inputPath, input);

  try {
    await run(`javac "${srcPath}"`, { cwd: jobDir }, "compile");
    const { stdout } = await run(
      `java -cp "${jobDir}" ${className} < "${inputPath}"`,
      { cwd: jobDir },
      "run",
    );
    return toResult(stdout);
  } catch (err) {
    if (isCompilerError(err)) return err;
    throw err;
  } finally {
    cleanup([jobDir]);
  }
}
