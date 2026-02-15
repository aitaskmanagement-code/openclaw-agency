#!/bin/bash
# Cloudflare Pages Auto-Deploy Script
# Usage: ./deploy-cf.sh <project-name> <dist-folder>
#
# Requirements: curl, sha1sum, python3
#
# Note: Due to Cloudflare API limitations, this script creates
# the deployment but files may need manual upload via dashboard
# for the first time. After that, GitHub integration is recommended.

ACCOUNT_ID="66c3ca2bb12a7d29a3da25c0afce2a9c"
CF_TOKEN="5yLJfMIQd-jOVPnum5H2u4nUv7oectGaoxHbOuet"

PROJECT_NAME="${1:-openclaw-agency}"
DIST_DIR="${2:-dist}"

echo "⚡ Cloudflare Pages Deploy"
echo "Project: $PROJECT_NAME"
echo "Directory: $DIST_DIR"
echo "---"

# Check dist folder exists
if [ ! -d "$DIST_DIR" ]; then
    echo "Error: $DIST_DIR not found!"
    exit 1
fi

cd "$DIST_DIR" || exit 1

# Build manifest
echo "Building manifest..."
MANIFEST=$(python3 -c "
import hashlib, json, os
m = {}
for r, d, fs in os.walk('.'):
    for f in fs:
        p = os.path.join(r, f)[2:]
        if not p.startswith('.'):
            with open(p, 'rb') as fp:
                m[p] = hashlib.sha1(fp.read()).hexdigest()
print(json.dumps(m))
")

# Create deployment
echo "Creating deployment..."
RESPONSE=$(curl -s -X POST "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects/$PROJECT_NAME/deployments" \
  -H "Authorization: Bearer $CF_TOKEN" \
  --form-string "manifest=$MANIFEST" \
  --form-string "branch=main")

DEPLOYMENT_ID=$(echo "$RESPONSE" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('result',{}).get('id',''))")
DEPLOYMENT_URL=$(echo "$RESPONSE" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('result',{}).get('url',''))")

if [ -z "$DEPLOYMENT_ID" ]; then
    echo "Error creating deployment:"
    echo "$RESPONSE"
    exit 1
fi

echo "✅ Deployment created!"
echo "ID: $DEPLOYMENT_ID"
echo "URL: $DEPLOYMENT_URL"
echo ""
echo "⚠️ Note: Due to Cloudflare API limitations, please upload files manually via:"
echo "   https://dash.cloudflare.com -> Pages -> $PROJECT_NAME -> Direct Upload"
echo ""
echo "Or connect GitHub for automatic deploys."
