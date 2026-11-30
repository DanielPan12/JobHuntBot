#!/bin/sh
# Start or reuse this checkout's standalone dashboard.
cd "$(dirname "$0")" || exit 1
exec node start.js "$@"
