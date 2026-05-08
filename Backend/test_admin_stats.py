import urllib.request
import json

BASE_URL = "http://localhost:5000/api"

def test_admin_stats():
    url = f"{BASE_URL}/admin/stats"
    try:
        with urllib.request.urlopen(url) as response:
            status = response.getcode()
            body = json.loads(response.read().decode())
            print(f"Status: {status}")
            print(f"Response: {json.dumps(body, indent=2)}")
    except urllib.error.HTTPError as e:
        print(f"HTTP Error: {e.code} - {e.reason}")
        print(f"Body: {e.read().decode()}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_admin_stats()
