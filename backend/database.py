from sqlalchemy import create_engine, Column, Integer, String, MetaData, Table, ForeignKey
from databases import Database
#import aiomysql
from db_config import DATABASE_URL


database = Database(DATABASE_URL)
metadata = MetaData()

companies = Table(
    'companies',
    metadata,
    Column('ID',Integer,primary_key=True,autoincrement=True),
    Column('company_id',Integer,unique=True, nullable=False),
    Column('company_name',String(50)),  
    Column('location',String(50))
)
departments = Table(
    "departments",
    metadata,
    Column("id", Integer, primary_key=True,autoincrement=True),
    Column("name", String(50)),
)

employees = Table(
    "employees",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("name", String(50)),
    Column("department_id", Integer, ForeignKey("departments.id")),
    Column('company_id',Integer,ForeignKey('companies.ID'))
)



engine = create_engine(DATABASE_URL)
metadata.create_all(engine)

