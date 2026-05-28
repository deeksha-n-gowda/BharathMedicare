from app.models.database import get_users_collection
from app.utils.password import hash_password

col = get_users_collection()
new_password = 'Admin@1234'
new_hash = hash_password(new_password)

for email in ['vishal@gmail.com', 'Deepak@gmail.com']:
    col.update_one({'email': email}, {'$set': {'password_hash': new_hash}})
    print(f'Reset password for: {email}')

print('New password for all users: Admin@1234')
