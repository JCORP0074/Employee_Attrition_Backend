from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import numpy as np
import joblib
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173",
                     "https://employee-attrition-frontend-six.vercel.app",
                     ],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"]
)

model = joblib.load("attrition_model.pkl")

class EmployeeData(BaseModel):
    Age: int
    BusinessTravel: str
    DailyRate: int
    Department: str
    DistanceFromHome: int
    Education: int
    EducationField: str
    EnvironmentSatisfaction: int
    Gender: str
    JobInvolvement: int
    JobLevel: int
    JobRole: str
    JobSatisfaction: int
    MaritalStatus: str
    MonthlyIncome: int
    MonthlyRate: int
    NumCompaniesWorked: int
    OverTime: str
    PercentSalaryHike: int
    RelationshipSatisfaction: int
    TotalWorkingYears: int
    TrainingTimesLastYear: int
    WorkLifeBalance: int
    YearsAtCompany: int
    YearsInCurrentRole: int
    YearsSinceLastPromotion: int
    YearsWithCurrManager: int

@app.get("/")
def home():
    return{"message" : "Employee Attrition Prediction API is running"}


@app.post("/predict")
def predict(data: EmployeeData):
    input_df = pd.DataFrame([data.model_dump()])

    prediction = model.predict(input_df)[0]
    probability = model.predict_proba(input_df)[0][1]

    return {
        "prediction" : int(prediction),
        "attrition_probability": float(probability)
    }




class SampleData (BaseModel):
    Age: int
    MonthlyIncome : int
    BusinessTravel: str
    DailyRate: int
    Department: str
    DistanceFromHome : int
    Education : int
    EducationField : str
    EnvironmentSatisfaction: int
    Gender: str
    JobInvolvement : int
    MaritalStatus : str
    MonthlyRate : int
    NumCompaniesWorked : int
    OverTime: str
    SalaryPercentHike: int
    RelationshipSatisfaction: int
    TotalWorkingYears: int
    TrainingTimesLastYear: int
    WorkLifeBalance: int
    YearsAtCompany: int
    YearsInCurrentRole: int
    YearsSinceLastPromotion: int
    YearsWithCurrManager: int


@app.post("/predict-test")
def predict_test(data: SampleData):
   return{
        "Message" : "Data Received Successfully",
        "Age" : data.Age,
        "MonthlyIncome" : data.MonthlyIncome,
        "BusinessTravel" : data.BusinessTravel,
        "DailyRate" : data.DailyRate,
        "Department" : data.Department,
        "DistanceFromHome" : data.DistanceFromHome,
        "Education" : data.Education,
        "EducationField" : data.EducationField,
        "EnvironmentSatisfaction" : data.EnvironmentSatisfaction,
        "Gender" : data.Gender,
        "JobInvolvement" : data.JobInvolvement,
        "MaritalStatus" : data.MaritalStatus,
        "MonthlyRate" : data.MonthlyRate,
        "NumCompaniesWorked" : data.NumCompaniesWorked,
        "OverTime" : data.OverTime,
        "SalaryPercentHike" : data.SalaryPercentHike,
        "RelationshipSatisfaction" : data.RelationshipSatisfaction,
        "TotalWorkingYears" : data.TotalWorkingYears,
        "TraningTimesLastYear" : data.TrainingTimesLastYear,
        "WorkLifeBalance" : data.WorkLifeBalance,
        "YearsAtCompany" : data.YearsAtCompany,
        "YearsInCurrentRole" : data.YearsInCurrentRole,
        "YearsSinceLastPromotion" : data.YearsSinceLastPromotion,
        "YearsWithCurrManager" : data.YearsWithCurrManager

    }