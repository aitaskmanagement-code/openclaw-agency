#!/bin/bash
# Cloudflare Pages Deployment Script
# Usage: ./deploy.sh <project-name> <dist-folder>

ACCOUNT_ID="66c3ca2bb12a7d29a3da25c0afce2a9c"
CF_API_TOKEN="5yLJfMIQd-jOVPnum5H2u4nUv7oectGaoxHbOuet"

PROJECT_NAME=${1:-openclaw-agency}
DIST_DIR=${2:-dist}

echo "Deploying $DIST_DIR to Cloudflare Pages project: $PROJECT_NAME"

cd "$DIST_DIR" || exit 1

# Build manifest
python3 << PYEOF
import os
import hashlib
import json
import urllib.request
import urllib.error

manifest = {}
for root, dirs, files in os.walk('.'):
    for f in files:
        path = os.path.join(root, f)[2:]
        with open(path, 'rb') as fp:
            sha = hashlib.sha256(fp.read()).hexdigest()
        manifest[path] = {"sha": sha}

data = json.dumps({"manifest": manifest, "branch": "main"}).encode('utf-8')

headers = {
    "Authorization": "Bearer $CF_API_TOKEN",
    "Content-Type": "application/json"
}

url = f"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects/$PROJECT_NAME/deployments"

req = urllib.request.Request(url, data=data, headers=headers, method='POST')

try:
    with urllib.request.urlopen(req) as response:
        result = json.loads(response.read().decode())
        if result.get('success'):
            print(f"Deployed! URL: {result['result']['url']}")
        else:
            print(f"Error: {result.get('errors')}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code}")
    print(e.read().decode())
PYEOF
