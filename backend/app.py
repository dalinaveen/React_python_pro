from fastapi import FastAPI,HTTPException
from sqlalchemy import select,insert
from database import database,departments,employees,companies
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5174",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.on_event('startup')
async def startup():
    await database.connect()

@app.on_event('shutdown')
async def shutdown():
    await database.disconnect()




#------------------ companys ------------------
@app.get('/companies')
async def get_companys():
    return await database.fetch_all(select(companies))


@app.post('/companys')
async def create_company(company_id:int,company_name:str,location:str):
    query=insert(companies).values(
        company_id=company_id,
        company_name=company_name,
        location=location

    )
    await database.execute(query)
    return {"status": "Company details added."}



#------------------ Departments ------------------

@app.get('/departments/')
async def get_departments():
    return await database.fetch_all(select(departments))

@app.post('/departments/')
async def create_departments(name :str):
    query=insert(departments).values(name=name)
    await database.execute(query)
    return {"status": "Department created"}


# ------------------ Employees ------------------


@app.get('/employees/')
async def get_employees():
    return await database.fetch_all(select(employees))
   
@app.post('/employees/')
async def create_employees(name:str,department_id: int,company_id:int):
    dept=await database.fetch_one(
        select(departments).where(departments.c.id==department_id )
    )
    cmp=await database.fetch_one(
        select(companies).where(companies.c.ID==company_id)
    )
    if not dept or not cmp:
        raise HTTPException(status_code=400, detail="Department or company not found check it's ID's. ")
    query= insert(employees).values(
        name=name,
        department_id=department_id,
        company_id=company_id
    )

    await database.execute(query)
    return {"status": "Employee created"}

