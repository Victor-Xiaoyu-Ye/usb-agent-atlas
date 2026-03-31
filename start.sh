#!/bin/bash
cd /workspace/usb-agent-atlas
export HOSTNAME=0.0.0.0
export PORT=8000
node .next/standalone/server.js
