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
        try:
            return e.code, json.loads(e.read().decode())
        except:
            return e.code, e.reason
    except Exception as e:
        return None, str(e)

if __name__ == "__main__":
   
    login_data = {
        "email": "debug@test.com",
        "password": "password123"
    }
    status, body = make_request("login", login_data)
    print(f"Login Result: {status} - {body}")
