
#!/bin/bash

BASE_URL="http://localhost:1323"
COOKIE_FILE="cookies.txt"

echo "Checking if me is logged in..."

HTTP_STATUS=$(curl -s -o /tmp/logout_response.txt -w "%{http_code}" \
  -X GET "$BASE_URL/api/me" \
  -H "Accept: application/json" \
  -b "$COOKIE_FILE" \
  -c "$COOKIE_FILE")

if [ "$HTTP_STATUS" = "200" ] || [ "$HTTP_STATUS" = "204" ]; then
    echo "Yes me is logged in!"
else
    echo "No me is not logged in: HTTP $HTTP_STATUS"
fi

cat /tmp/logout_response.txt
rm -f /tmp/logout_response.txt
