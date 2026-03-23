import {use, useState} from "react";
import "./App.css"

function App() {
  const [age, setAge] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [result, setResult] = useState(null);
  const [businessTravel, setBusinessTravel] = useState("");
  const [dailyRate, setDailyRate] = useState("");
  const [department, setDepartment] = useState("");
  const [distanceFromHome, setDistanceFromHome] =useState("");
  const [education, setEducation] = useState("");
  const [educationField, setEducationField] = useState("");
  const [environmentSatisfaction, setEnvironmentSatisfaction] = useState("");
  const [gender, setGender] = useState("");
  const [jobInvolvement, setJobInvolvement] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [monthlyRate, setMonthlyRate] = useState("");
  const [numCompaniesWorked, setNumCompaniesWorked] = useState("");
  const [overTime, setOverTime] = useState("");
  const [percentSalaryHike, setPercentSalaryHike] = useState("");
  const [relationshipSatisfaction, setRelationshipSatisfaction] = useState("");
  const [totalWorkingYears, setTotalWorkingYears] = useState("");
  const [trainingTimesLastYear, setTrainingTimesLastYear] = useState("");
  const [workLifeBalance, setWorkLifeBalance] = useState("");
  const [yearsAtCompany, setYearsAtCompany] = useState("");
  const [yearsInCurrentRole, setYearsInCurrentRole] = useState("");
  const [yearsSinceLastPromotion, setYearsSinceLastPromotion] = useState("");
  const [yearsWithCurrManager, setYearsWithCurrManager] = useState("");
  const [jobSatisfaction,setJobSatisfaction] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [jobLevel, setJobLevel] = useState("");

  
  const handlePredict = async () => {
    const data ={
      Age: Number(age),
      MonthlyIncome: Number(monthlyIncome),
      BusinessTravel: businessTravel,
      DailyRate: Number(dailyRate),
      Department: department,
      DistanceFromHome: Number(distanceFromHome),
      Education: Number(education),
      EducationField: educationField,
      EnvironmentSatisfaction: environmentSatisfaction,
      Gender: gender,
      JobInvolvement: jobInvolvement,
      MaritalStatus: maritalStatus,
      MonthlyRate: monthlyRate,
      NumCompaniesWorked: numCompaniesWorked,
      OverTime: overTime,
      PercentSalaryHike: percentSalaryHike,
      RelationshipSatisfaction: relationshipSatisfaction,
      TotalWorkingYears: totalWorkingYears,
      TrainingTimesLastYear: trainingTimesLastYear,
      WorkLifeBalance: workLifeBalance,
      YearsAtCompany: yearsAtCompany,
      YearsInCurrentRole: yearsInCurrentRole,
      YearsSinceLastPromotion: yearsSinceLastPromotion,
      YearsWithCurrManager: yearsWithCurrManager,
      JobSatisfaction: jobSatisfaction,
      JobRole: jobRole,
      JobLevel: jobLevel

    };

    const response = await fetch("http://127.0.0.1:8000/predict", {
      method:"POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const resultData = await response.json()
    console.log(resultData)
    setResult(resultData)
    
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>Employee Attrition Predictor</h1>
        <p>Machine Learning Prediction System</p>
      

        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Monthly Income:</label>
          <input
            type="number"
            value={monthlyIncome}
            onChange={(e) => setMonthlyIncome(e.target.value)}
          />
        </div>


        <div className="form-group">
          <label>Business Travel:</label>
          <select
            value = {businessTravel}
            onChange={(e) => setBusinessTravel(e.target.value)}>
              <option value="">Select</option>
              <option value="Travel_Rarely">Travel Rarely</option>
              <option value="Travel_Frequently">Travel Frequently</option>
              <option value="Non-Travel">Non-Travel</option>
          </select>
        </div>

        <div className="form-group">
          <label>Job Role:</label>
          <select value={jobRole} onChange={(e) => setJobRole(e.target.value)}>
            <option value="">Select</option>
            <option value="Sales Executive ">Sales Executive </option>
            <option value="Research Scientist">Research Scientist</option>
            <option value="Laboratory Technician">Laboratory Technician</option>
            <option value="Manufacturing Director">Manufacturing Director</option>
            <option value="Healthcare Representative">Healthcare Representative</option>
            <option value="Manager">Manager</option>
            <option value="Sales Representative">Sales Representative</option>
            <option value="Research Director">Research Director</option>
            <option value="Human Resources">Human Resources</option>
          </select>
        </div>

        <div className="form-group">
          <label>Daily Rate:</label>
          <input
            type="number"
            value={dailyRate}
            onChange={(e) => setDailyRate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Department:</label>
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">Select</option>
              <option value="Research & Development">Research & Development</option>
              <option value="Sales">Sales</option>
              <option value="Human Resources">Human Resources</option>
          </select>
        </div>

        <div className="form-group">
          <label>Distance From Home:</label>
          <input
          type="number"
          value={distanceFromHome}
          onChange={(e) => setDistanceFromHome(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Job Level:</label>
          <input
            type="number"
            value={jobLevel}
            onChange={(e) => setJobLevel(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Education</label>
          <input
          type="number"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Education Field:</label>
          <select value={educationField} onChange={(e) => setEducationField(e.target.value)}>
            <option value="">Select</option>
            <option value="Life Sciences">Life Sciences</option>
            <option value="Medical">Medical</option>
            <option value="Marketing">Marketing</option>
            <option value="Technical Degree">Technical Degree</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Gender:</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label>Marital Status:</label>
          <select value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)}>
            <option value="">Select</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
          </select>
        </div>

        <div className="form-group">
          <label>Overtime:</label>
          <select value={overTime} onChange={(e) => setOverTime(e.target.value)}>
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        <div className="form-group">
          <label>Environment Satisfaction</label>
          <input
            type="number"
            value={environmentSatisfaction}
            onChange={(e) => setEnvironmentSatisfaction(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Job Invlovement:</label>
          <input
            type="number"
            value={jobInvolvement}
            onChange={(e) => setJobInvolvement(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Monthly Rate:</label>
          <input
            type="number"
            value={monthlyRate}
            onChange={(e) => setMonthlyRate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Number of Companies Worked:</label>
          <input
            type="number"
            value={numCompaniesWorked}
            onChange={(e) => setNumCompaniesWorked(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Salary Percent Hike:</label>
          <input
            type="number"
            value={percentSalaryHike}
            onChange={(e) => setPercentSalaryHike(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Relationship Satisfaction:</label>
          <input
            type="number"
            value={relationshipSatisfaction}
            onChange={(e) => setRelationshipSatisfaction(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Total Working Years:</label>
          <input
            type="number"
            value={totalWorkingYears}
            onChange={(e) => setTotalWorkingYears(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Training Times Last Year:</label>
          <input
            type="number"
            value={trainingTimesLastYear}
            onChange={(e) => setTrainingTimesLastYear(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Work Life Balance:</label>
          <input
            type="number"
            value={workLifeBalance}
            onChange={(e) => setWorkLifeBalance(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Years at Company:</label>
          <input
            type="number"
            value={yearsAtCompany}
            onChange={(e) => setYearsAtCompany(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Years In Current Role:</label>
          <input
            type="number"
            value={yearsInCurrentRole}
            onChange={(e) => setYearsInCurrentRole(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Years Since Last Promotion:</label>
          <input
            type="number"
            value={yearsSinceLastPromotion}
            onChange={(e) => setYearsSinceLastPromotion(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Years With Current Manager:</label>
          <input
            type="number"
            value={yearsWithCurrManager}
            onChange={(e) => setYearsWithCurrManager(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Job Satisfaction:</label>
          <input
            type="number"
            value={jobSatisfaction}
            onChange={(e) => setJobSatisfaction(e.target.value)}
          />
        </div>




        <button className="predict-btn" onClick={handlePredict}>Predict</button>




        {result && (
          <div className="result-group">
            <p>Prediction: {result.prediction === 1 ? "Attrition": "No Attrition" }</p>
            <p>Probability"  {(result.attrition_probability * 100).toFixed(2)}%</p>
            <p>Message: {result.message}</p>
          </div>
        )}
      </div>
    </div>
    
  );
}

export default App;