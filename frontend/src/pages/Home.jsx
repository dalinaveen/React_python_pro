import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import DepartmentList from '../components/DepartmentList'
import EmployeeList from '../components/EmployeeList'
import CompanyList from '../components/CompanyList'
import { green, red } from '@mui/material/colors'
import '../App.css';
function Home() {
  return (
    <div >
      <header>
        <header class="navbar-container">
    <div class="logo">LOGO</div>
    
    {/* <!-- This is the container for your links --> */}
    <nav class="nav-links">
      <Link to='/Home'>Home</Link>
      <Link to="/departments">Departments</Link>
        <Link to="/employees" >Employees</Link>
        <Link to='/companies' >Companies</Link>
    </nav>
</header>

      </header>
      {/* <nav class='navbar'>
        <h1 class='logo'>LOGO</h1>
        <Link to="/departments" class='navber_link'>Departments</Link>  <Link to="/employees" class='navber_link'>Employees</Link> <Link to='/companies' class='navber_link'>Companies</Link>
      </nav> */}
      <Routes>
        <Route path="/" element={<h2>Welcome to the Home Page</h2>} />
        <Route path="/departments" element={<DepartmentList />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path='/companies' element={<CompanyList />} />

      </Routes>
    </div>
  )
}

export default Home