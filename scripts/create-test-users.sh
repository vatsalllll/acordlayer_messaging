#!/bin/bash

# Create Test Users Script
BASE_URL="http://localhost:8065"

echo "Creating test users..."

# Create User 1
curl -X POST "$BASE_URL/api/v4/users" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "username": "admin",
    "password": "Admin123!",
    "first_name": "Admin",
    "last_name": "User"
  }'

echo ""

# Create User 2
curl -X POST "$BASE_URL/api/v4/users" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user1@test.com",
    "username": "user1",
    "password": "User123!",
    "first_name": "Test",
    "last_name": "User1"
  }'

echo ""

# Create User 3
curl -X POST "$BASE_URL/api/v4/users" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user2@test.com",
    "username": "user2",
    "password": "User123!",
    "first_name": "Test",
    "last_name": "User2"
  }'

echo ""
echo "Users created successfully!"
echo "Login credentials:"
echo "  - admin@test.com / Admin123!"
echo "  - user1@test.com / User123!"
echo "  - user2@test.com / User123!"
