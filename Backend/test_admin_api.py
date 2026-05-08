import requests
import json

BASE_URL = "http://localhost:5000"

def test_api():
    print("Testing Backend API...")
    
    # 1. Test GET /api/teams
    try:
        response = requests.get(f"{BASE_URL}/api/teams")
        print(f"GET /api/teams: {response.status_code}")
        print(f"Teams: {response.json()}")
    except Exception as e:
        print(f"Error testing teams: {e}")

    # 2. Test POST /api/teams
    try:
        payload = {"name": "Test Team Alpha"}
        response = requests.post(f"{BASE_URL}/api/teams", json=payload)
        print(f"POST /api/teams: {response.status_code}")
        team_id = response.json().get('id')
        print(f"Added Team ID: {team_id}")
        
        # 3. Test DELETE /api/teams
        if team_id:
            del_response = requests.delete(f"{BASE_URL}/api/teams/{team_id}")
            print(f"DELETE /api/teams/{team_id}: {del_response.status_code}")
    except Exception as e:
        print(f"Error testing team CRUD: {e}")

if __name__ == "__main__":
    test_api()
