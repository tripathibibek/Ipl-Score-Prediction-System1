from pymongo import MongoClient
import hashlib

client = MongoClient('mongodb://localhost:27017/')
db = client['ipl_prediction']
admin = db['user'].find_one({"role": "admin"})
if admin:
    email = admin.get('email')
    hashed_pw = admin.get('password')
    print(f"EMAIL:{email}")
    if hashlib.sha256("admin123".encode()).hexdigest() == hashed_pw:
        print("PASSWORD:admin123")
    else:
        print(f"PASSWORD:UNKNOWN (Hash: {hashed_pw})")
else:
    print("NO_ADMIN")
