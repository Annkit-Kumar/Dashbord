import React from 'react';
import { Paper, Typography } from '@mui/material';

const StatCard = ({ title, value, height = 150 }) => (
  <Paper
    elevation={2}
    sx={{
      p: 3,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      height: height,
      borderRadius: 2,
    }}
  >
    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
      {title}
    </Typography>
    <Typography variant="h4">
      {value}
    </Typography>
  </Paper>
);

export default StatCard;
