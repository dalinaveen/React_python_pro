import React from 'react'
import { useState, useEffect } from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material'
function DepartmentList() {
  const [departments, setDepartments] = useState([])

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/departments/`)
      .then(res => res.json())
      .then(data => setDepartments(data))
  }, [])

  return (
    <Paper sx={{ pl: 15,pr:50, mt: 7}}>
      <Typography variant="h5" component="h2" gutterBottom>
        Departments
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow >
              <TableCell style={{fontWeight:700}}>Dept ID</TableCell>
              <TableCell style={{fontWeight:700}}>Dept Name</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {departments.map(dept => (
              <TableRow key={dept.id}>
                <TableCell>{dept.id}</TableCell>
                <TableCell>{dept.name}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

export default DepartmentList