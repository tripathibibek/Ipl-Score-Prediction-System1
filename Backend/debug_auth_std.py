import urllib.request
import json

BASE_URL = "http://localhost:5000/api"

def make_request(path, data):
    url = f"{BASE_URL}/{path}"
    req = urllib.request.Request(url, data=json.dumps(data).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as response:
            status = response.getcode()
            body = json.loads(response.read().decode())
            return status, body
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode())
    except Exception as e:
        return None, str(e)

def test_auth():
    print("Testing Registration...")
    reg_data = {
        "fullName": "Debug User",
        "email": "debug@test.com",
        "password": "password123"
    }
    status, body = make_request("register", reg_data)
    print(f"Registration: {status} - {body}")

    print("\nTesting Login...")
    login_data = {
        "email": "debug@test.com",
        "password": "password123"
    }
    status, body = make_request("login", login_data)
    print(f"Login: {status} - {body}")

if __name__ == "__main__":
    test_auth()
