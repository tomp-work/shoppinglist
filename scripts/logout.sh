
#!/bin/bash

BASE_URL="http://localhost:1323"
COOKIE_FILE="cookies.txt"

echo "Logging out..."

HTTP_STATUS=$(curl -s -o /tmp/logout_response.txt -w "%{http_code}" \
  -X POST "$BASE_URL/api/logout" \
  -H "Accept: application/json" \
  -b "$COOKIE_FILE" \
  -c "$COOKIE_FILE")

if [ "$HTTP_STATUS" = "200" ] || [ "$HTTP_STATUS" = "204" ]; then
    echo "Logout successful!"

    # Remove locally stored authentication cookies
    rm -f "$COOKIE_FILE"
else
    echo "Logout failed: HTTP $HTTP_STATUS"
    cat /tmp/logout_response.txt
    exit 1
fi

rm -f /tmp/logout_response.txt
