import requests

url = 'http://localhost:5001/api/auth/login'
data = {'username': 'admin', 'password': 'password'}

try:
    print(f"Testing connection to {url}...")
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        print("Login successful!")
        print(response.json())
    else:
        print("Login failed!")
        print(response.text)
except Exception as e:
    print(f"Error: {e}")
