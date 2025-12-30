from urllib.parse import quote_plus

DB_USER = "root"
DB_PASSWORD = quote_plus("Naveen@1234")
DB_HOST = "localhost"
DB_PORT = 3306
DB_NAME = "company_db"

DATABASE_URL = (
    f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)