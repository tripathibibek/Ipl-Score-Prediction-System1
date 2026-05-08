import requests
import json

BASE_URL = "http://localhost:5000/api"

def test_registration():
    print("Testing Registration...")
    data = {
        "fullName": "Test User",
        "email": "test@example.com",
        "password": "password123"
    }
    try:
        response = requests.post(f"{BASE_URL}/register", json=data)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        return response.status_code
    except Exception as e:
        print(f"Error: {e}")
        return None

def test_login():
    print("\nTesting Login...")
    data = {
        "email": "test@example.com",
        "password": "password123"
    }
    try:
        response = requests.post(f"{BASE_URL}/login", json=data)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        return response.status_code
    except Exception as e:
        print(f"Error: {e}")
        return None

if __name__ == "__main__":
    # First try login in case it exists
    status = test_login()
    if status != 200:
        test_registration()
        test_login()
