import express from "express";
import http from "http";
import { WebSocketServer } from "ws";
import cors from "cors";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs"; 
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET;

const app = express();
app.use(cookieParser());
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const styles = {
  clear: "\x1b[2J\x1b[H",
  cyan: "\x1b[1;36m",
  green: "\x1b[1;32m",
  reset: "\x1b[0m",
  prompt: "\r\nayush@portfolio:~$ "
};

wss.on("connection", (ws) => {
  console.log("Client connected via secure transient bridge");
  let inputBuffer = "";

  let wsToken = null;
  let isAuthenticated = false;

  ws.send(`${styles.clear}${styles.cyan}Welcome to Ayush's terminal${styles.reset}\r\n`);
  ws.send(`Type ${styles.green}'following commands'${styles.reset} to read out the portfolio:\r\n`);
  ws.send(`${styles.green}'clear'${styles.reset}               Reset canvas rows.\r\n`);
  ws.send(`${styles.green}'ayush'${styles.reset}               Ayush's Portfolio.\r\n`);
  ws.send(`${styles.green}'ayush projects'${styles.reset}      Ayush's Projects.\r\n`);
  ws.send(`${styles.green}'ayush experience'${styles.reset}    Ayush's Experience.\r\n`);
  ws.send(`${styles.green}'login password'${styles.reset}      Authenticate secure vault.\r\n`);
  ws.send(`${styles.green}'ayush data'${styles.reset}          View encrypted contact data.\r\n`);
  ws.send(`${styles.green}'ayush contact'${styles.reset}       Ayush's Contact.${styles.prompt}`)

  const handleCommand = async (commandLine) => {
    const cmd = commandLine.trim().toLowerCase();

    if (cmd === "") {
      ws.send(styles.prompt);
      return;
    }

    if (cmd === "clear") {
      ws.send(styles.clear + styles.prompt);
      return;
    }

    if (cmd.startsWith("login ")) {
      const password = cmd.replace("login ", "").trim();
      console.log(process.env.VAULT_PASSWORD_HASH);

      let failedAttempts = 0;
      let blockedUntil = 0;

      if (Date.now() < blockedUntil) {
        ws.send("\r\nToo many attempts. Try later.\r\n");
        return;
      }

      const isMatch = await bcrypt.compare(password, process.env.VAULT_PASSWORD_HASH);

      if (!isMatch) {
        failedAttempts++;

        if (failedAttempts >= 5) {
          blockedUntil = Date.now() + 60 * 1000; // 1 min
          failedAttempts = 0;
        }
        ws.send("\r\nWrong password\r\n");
        ws.send(styles.prompt);
        return;
      }

      failedAttempts = 0;

      const token = jwt.sign(
        { vault: true },
        JWT_SECRET,
        { expiresIn: "1h" }
      );

      wsToken = token;
      isAuthenticated = true;

      ws.send("\r\nVault unlocked\r\n");
      ws.send(styles.prompt);
      return;
    }

    if (cmd === "ayush") {
      const isWin = process.platform === "win32";
      const shellBinary = isWin ? "powershell.exe" : "bash";
      const scriptFile = isWin ? "init-shell.ps1" : "init-shell.sh";
      
      let scriptPath = path.join(__dirname, scriptFile);
      
      if (!fs.existsSync(scriptPath)) {
        scriptPath = path.join(__dirname, "backend", scriptFile);
      }

      console.log(`[Runtime Debug] Spawning worker for path: ${scriptPath}`);

      const spawnArgs = isWin 
        ? ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", `& "${scriptPath}"`]
        : [scriptPath];

      const spawnOptions = isWin 
        ? { stdio: ['ignore', 'pipe', 'pipe'] } 
        : {};

      const psWorker = spawn(shellBinary, spawnArgs, spawnOptions);

      psWorker.stdout.setEncoding("utf8");
      psWorker.stderr.setEncoding("utf8");

      psWorker.stdout.on("data", (data) => {
        const formatting = data.toString().replace(/\r?\n/g, "\r\n");
        if (ws.readyState === ws.OPEN) {
          ws.send(formatting);
        }
      });

      psWorker.stderr.on("data", (data) => {
        if (ws.readyState === ws.OPEN) {
          ws.send(`\r\n\x1b[1;31m[Script Error]: ${data.toString()}\x1b[0m\r\n`);
        }
      });

      psWorker.on("close", (code) => {
        console.log(`[Runtime Debug] Worker process closed with code: ${code}`);
        if (ws.readyState === ws.OPEN) {
          ws.send(styles.prompt);
        }
      });

      return;
    }

    if (cmd === "ayush experience") {

      const isWin = process.platform === "win32";
      const shellBinary = isWin ? "powershell.exe" : "bash";
      const scriptFile = isWin ? "exp-shell.ps1" : "exp-shell.sh";
      
      let scriptPath = path.join(__dirname, scriptFile);
      
      if (!fs.existsSync(scriptPath)) {
        scriptPath = path.join(__dirname, "backend", scriptFile);
      }

      console.log(`[Runtime Debug] Spawning worker for path: ${scriptPath}`);

      const spawnArgs = isWin 
        ? ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", `& "${scriptPath}"`]
        : [scriptPath];

      const spawnOptions = isWin 
        ? { stdio: ['ignore', 'pipe', 'pipe'] }
        : {};

      const psWorker = spawn(shellBinary, spawnArgs, spawnOptions);

      psWorker.stdout.setEncoding("utf8");
      psWorker.stderr.setEncoding("utf8");

      psWorker.stdout.on("data", (data) => {
        const formatting = data.toString().replace(/\r?\n/g, "\r\n");
        if (ws.readyState === ws.OPEN) {
          ws.send(formatting);
        }
      });

      psWorker.stderr.on("data", (data) => {
        if (ws.readyState === ws.OPEN) {
          ws.send(`\r\n\x1b[1;31m[Script Error]: ${data.toString()}\x1b[0m\r\n`);
        }
      });

      psWorker.on("close", (code) => {
        console.log(`[Runtime Debug] Worker process closed with code: ${code}`);
        if (ws.readyState === ws.OPEN) {
          ws.send(styles.prompt);
        }
      });

      return;
    }

    if (cmd === "ayush projects") {

      const isWin = process.platform === "win32";
      const shellBinary = isWin ? "powershell.exe" : "bash";
      const scriptFile = isWin ? "projects-shell.ps1" : "projects-shell.sh";
      
      let scriptPath = path.join(__dirname, scriptFile);
      
      if (!fs.existsSync(scriptPath)) {
        scriptPath = path.join(__dirname, "backend", scriptFile);
      }

      console.log(`[Runtime Debug] Spawning worker for path: ${scriptPath}`);

      const spawnArgs = isWin 
        ? ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", `& "${scriptPath}"`]
        : [scriptPath];

      const spawnOptions = isWin 
        ? { stdio: ['ignore', 'pipe', 'pipe'] } 
        : {};

      const psWorker = spawn(shellBinary, spawnArgs, spawnOptions);

      psWorker.stdout.setEncoding("utf8");
      psWorker.stderr.setEncoding("utf8");

      psWorker.stdout.on("data", (data) => {
        const formatting = data.toString().replace(/\r?\n/g, "\r\n");
        if (ws.readyState === ws.OPEN) {
          ws.send(formatting);
        }
      });

      psWorker.stderr.on("data", (data) => {
        if (ws.readyState === ws.OPEN) {
          ws.send(`\r\n\x1b[1;31m[Script Error]: ${data.toString()}\x1b[0m\r\n`);
        }
      });

      psWorker.on("close", (code) => {
        console.log(`[Runtime Debug] Worker process closed with code: ${code}`);
        if (ws.readyState === ws.OPEN) {
          ws.send(styles.prompt);
        }
      });

      return;
    }

    if (cmd === "ayush contact") {

      const isWin = process.platform === "win32";
      const shellBinary = isWin ? "powershell.exe" : "bash";
      const scriptFile = isWin ? "contact-shell.ps1" : "contact-shell.sh";
      
      let scriptPath = path.join(__dirname, scriptFile);
      
      if (!fs.existsSync(scriptPath)) {
        scriptPath = path.join(__dirname, "backend", scriptFile);
      }

      console.log(`[Runtime Debug] Spawning worker for path: ${scriptPath}`);

      const spawnArgs = isWin 
        ? ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", `& "${scriptPath}"`]
        : [scriptPath];

      const spawnOptions = isWin 
        ? { stdio: ['ignore', 'pipe', 'pipe'] }
        : {};

      const psWorker = spawn(shellBinary, spawnArgs, spawnOptions);

      psWorker.stdout.setEncoding("utf8");
      psWorker.stderr.setEncoding("utf8");

      psWorker.stdout.on("data", (data) => {
        const formatting = data.toString().replace(/\r?\n/g, "\r\n");
        if (ws.readyState === ws.OPEN) {
          ws.send(formatting);
        }
      });

      psWorker.stderr.on("data", (data) => {
        if (ws.readyState === ws.OPEN) {
          ws.send(`\r\n\x1b[1;31m[Script Error]: ${data.toString()}\x1b[0m\r\n`);
        }
      });

      psWorker.on("close", (code) => {
        console.log(`[Runtime Debug] Worker process closed with code: ${code}`);
        if (ws.readyState === ws.OPEN) {
          ws.send(styles.prompt);
        }
      });

      return;
    }

    if(cmd === 'ayush data'){

      if (!isAuthenticated || !wsToken) {
        ws.send("\r\nVault locked. Please login first.\r\n");
        ws.send(styles.prompt);
        return;
      }
      
      const isWin = process.platform === "win32";
      const shellBinary = isWin ? "powershell.exe" : "bash";
      const scriptFile = isWin ? "vault-read.ps1" : "vault-read.sh";
      
      let scriptPath = path.join(__dirname, scriptFile);
      
      if (!fs.existsSync(scriptPath)) {
        scriptPath = path.join(__dirname, "backend", scriptFile);
      }

      console.log(`[Runtime Debug] Spawning worker for path: ${scriptPath}`);

      const spawnArgs = isWin 
        ? ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", `& "${scriptPath}"`]
        : [scriptPath];

      const spawnOptions = isWin 
        ? { stdio: ['ignore', 'pipe', 'pipe'] }
        : {};

      const psWorker = spawn(shellBinary, spawnArgs, spawnOptions);

      psWorker.stdout.setEncoding("utf8");
      psWorker.stderr.setEncoding("utf8");

      psWorker.stdout.on("data", (data) => {
        const formatting = data.toString().replace(/\r?\n/g, "\r\n");
        if (ws.readyState === ws.OPEN) {
          ws.send(formatting);
          console.log(formatting);
        }
      });

      psWorker.stderr.on("data", (data) => {
        if (ws.readyState === ws.OPEN) {
          ws.send(`\r\n\x1b[1;31m[Script Error]: ${data.toString()}\x1b[0m\r\n`);
        }
      });

      psWorker.on("close", (code) => {
        console.log(`[Runtime Debug] Worker process closed with code: ${code}`);
        if (ws.readyState === ws.OPEN) {
          ws.send(styles.prompt);
        }
      });

      return;
    }

    ws.send(`\r\ncommand not found: ${cmd}\r\n${styles.prompt}`);
  };  

  ws.on("message", (msg) => {
    if (ws.readyState !== ws.OPEN) return;

    const data = msg.toString();
    if (data.startsWith('{"type":"resize"')) return;
    
    for (let i = 0; i < data.length; i++) {
      const char = data[i];

      if (char === "\r" || char === "\n") {
        handleCommand(inputBuffer);
        inputBuffer = "";
      } else if (char === "\x7f" || char === "\b") {
        if (inputBuffer.length > 0) {
          inputBuffer = inputBuffer.slice(0, -1);
          ws.send("\b \b");
        }
      } else {
        if (char.charCodeAt(0) >= 32 && char.charCodeAt(0) <= 126) {
          inputBuffer += char;
          ws.send(char);
        }
      }
    }
  });
});

app.post("/api/contact", (req, res) => {
  const payload = JSON.stringify(req.body);

  const scriptPath = path.join(__dirname, "contact.ps1");

  const ps = spawn("powershell.exe", [
    "-NoProfile",
    "-ExecutionPolicy",
    "Bypass",
    "-File",
    scriptPath,
  ]);

  let stdout = "";
  let stderr = "";

  ps.stdin.write(payload);
  ps.stdin.end();

  ps.stdout.on("data", (data) => {
    stdout += data.toString();
  });

  ps.stderr.on("data", (data) => {
    stderr += data.toString();
  });

  ps.on("close", (code) => {
    console.log("STDOUT:", stdout);
    console.log("STDERR:", stderr);

    if (code !== 0) {
      return res.status(500).send("PowerShell failed");
    }

    res.send("Ok");
  });
});

const hashedPassword = process.env.VAULT_PASSWORD_HASH;

app.post("/api/unlock", async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ success: false, message: "Password required" });
    }

    const isMatch = await bcrypt.compare(password, process.env.VAULT_PASSWORD_HASH);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Wrong password" });
    }

    const token = jwt.sign(
      { vault: true },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      success: true,
      token
    });

  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Transient-Spawning Script Server live on port ${PORT}`);
});