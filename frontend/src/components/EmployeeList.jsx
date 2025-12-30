import React from 'react'
import { useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material'

function EmployeeList() {
  const [employees, setEmployees] = useState([])
  const location =useLocation()

  useEffect(() => {
    
    fetch(`${import.meta.env.VITE_API_BASE_URL}/employees/`)
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error(err))
  }, [location.pathname])

  return (
    <Paper sx={{ p: 10,pr:30, mt: 0}}>
      <Typography variant="h5" component="h2" gutterBottom>
        Employees
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell style={{fontWeight:700}}>Emp ID</TableCell>
              <TableCell style={{fontWeight:700}}>Name</TableCell>
              <TableCell style={{fontWeight:700}}>Dept ID</TableCell>
              <TableCell style={{fontWeight:700}}>Company ID</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map(emp => (
              <TableRow key={emp.id}>
                <TableCell >{emp.id}</TableCell>
                <TableCell>{emp.name}</TableCell>
                <TableCell>{emp.department_id}</TableCell>
                 <TableCell>{emp.company_id}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

export default EmployeeList