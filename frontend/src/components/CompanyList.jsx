import React from 'react'
import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material'


function CompanyList() {
    const [companies, setCompanies] = useState([])
    const location = useLocation()

    useEffect(() => {

        fetch(`${import.meta.env.VITE_API_BASE_URL}/companies/`)
            .then(res => {
                if (!res.ok) {
                    throw new Error("API error");
                }
                return res.json();
            })
            .then(data => {
                console.log("Companies from API:", data); // 🔍 DEBUG
                setCompanies(data);
            })
            .catch(err => console.error("Fetch error:", err));
    }, [location.pathname]
    )
    return (
        <Paper sx={{ p: 10, mt: 0}}>
              <Typography variant="h5" component="h2" gutterBottom>
                Companies
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell style={{fontWeight:700}}>ID</TableCell>
                      <TableCell style={{fontWeight:700}}>Business ID</TableCell>
                      <TableCell style={{fontWeight:700}}>Company Name</TableCell>
                      <TableCell style={{fontWeight:700}}>Location</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {companies.map(c => (
                      <TableRow key={c.ID}>
                        <TableCell>{c.ID}</TableCell>
                        <TableCell>{c.company_id}</TableCell>
                        <TableCell>{c.company_name}</TableCell>
                        <TableCell>{c.location}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          )
        }
export default CompanyList;