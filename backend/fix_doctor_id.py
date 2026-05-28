from app.models.database import get_users_collection
from app.utils.id_generator import generate_unique_id

col = get_users_collection()
user = col.find_one({'email': 'Deepak@gmail.com'})

if user.get('doctor_id'):
    print('Doctor already has ID:', user['doctor_id'])
else:
    new_id = generate_unique_id('doctor')
    col.update_one({'email': 'Deepak@gmail.com'}, {'$set': {'doctor_id': new_id}})
    print('Assigned doctor_id:', new_id)
