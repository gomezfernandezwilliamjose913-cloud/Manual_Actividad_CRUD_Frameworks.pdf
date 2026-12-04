import os
import pymysql

class Config:
    USER = 'root'
    PASSWORD = ''
    HOST = 'localhost'
    DATABASE = 'db_products'
    
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        f'mysql+pymysql://{USER}:{PASSWORD}@{HOST}/{DATABASE}'
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False