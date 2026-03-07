#!/usr/bin/env node

const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const root = process.cwd()
const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next')
const manifestPath = path.join(root, '.next', 'server', 'middleware-manifest.json')

function ensureMiddlewareManifest() {
  const dir = path.dirname(manifestPath)
  fs.mkdirSync(dir, { recursive: true })

  if (!fs.existsSync(manifestPath)) {
    const emptyManifest = {
      version: 2,
      middleware: {},
      functions: {},
      sortedMiddleware: [],
    }

    fs.writeFileSync(manifestPath, JSON.stringify(emptyManifest))
  }
}

ensureMiddlewareManifest()

const child = spawn(process.execPath, [nextBin, 'dev', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: process.env,
})

const tick = setInterval(ensureMiddlewareManifest, 250)

function shutdown(signal) {
  clearInterval(tick)
  if (!child.killed) {
    child.kill(signal)
  }
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

child.on('close', (code) => {
  clearInterval(tick)
  process.exit(code ?? 0)
})
