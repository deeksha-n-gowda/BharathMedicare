from app.models.database import get_users_collection
from app.utils.password import hash_password
from datetime import datetime

col = get_users_collection()

admin = {
    'email': 'admin@bharathmedicare.com',
    'password_hash': hash_password('Admin@1234'),
    'role': 'admin',
    'full_name': 'System Admin',
    'is_active': True,
    'is_verified': True,
    'is_profile_complete': True,
    'created_at': datetime.utcnow()
}

col.insert_one(admin)
print('Admin created successfully')
print('Email: admin@bharathmedicare.com')
print('Password: Admin@1234')
