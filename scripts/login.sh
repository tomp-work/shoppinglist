#!/bin/bash

BASE_URL="http://localhost:1323"
COOKIE_FILE="cookies.txt"

curl -i -X POST "$BASE_URL/api/login" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "username": "tom",
    "password": "123"
  }' \
  -c "$COOKIE_FILE"
  