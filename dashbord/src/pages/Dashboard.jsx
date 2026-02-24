import React from 'react';
import { Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';

const Dashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        Business Overview
      </Typography>

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={4}>
          <StatCard title="Total Users" value="34,540" />
        </Grid>

        <Grid xs={12} sm={6} md={4}>
          <StatCard title="Revenue" value="$78,200" />
        </Grid>

        <Grid xs={12} md={4}>
          <StatCard title="Growth" value="+21%" />
        </Grid>

        <Grid xs={12} md={8}>
          <StatCard title="User Analytics" value={<DataTable />} height={350} />
        </Grid>

        <Grid xs={12} md={4}>
          <StatCard title="Recent Activity" value="65+ events" height={350} />
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
