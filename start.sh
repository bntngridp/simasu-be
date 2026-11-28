#!/bin/sh
set -eu

: "${JWT_SECRET_KEY:?Set JWT_SECRET_KEY for Express}"
mkdir -p /data/uploads

exec "$@"
