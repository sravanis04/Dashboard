import React, { useState } from 'react';
import { Box, Button, Typography, Grid, AppBar, Toolbar, CssBaseline, Container } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { mockTasks, mockTeamMembers } from './data/mockData';
import TaskList from './components/TaskList';
import ProgressChart from './components/ProgressChart';
import AssignTaskModal from './components/AssignTaskModal';
import TaskDetailModal from './components/TaskDetailModal';

const TeamLeaderDashboard = () => {
  const [tasks, setTasks] = useState(mockTasks);
  const [teamMembers] = useState(mockTeamMembers);
  const [isAssignModalOpen, setAssignModalOpen] = useState(false);
  const [isDetailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const handleOpenAssignModal = () => setAssignModalOpen(true);
  const handleCloseAssignModal = () => setAssignModalOpen(false);

  const handleViewTaskDetails = (task) => {
    setSelectedTask(task);
    setDetailModalOpen(true);
  };
  const handleCloseTaskDetails = () => {
    setSelectedTask(null);
    setDetailModalOpen(false);
  };
  
  const handleAssignTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const handleSubmitToAdmin = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: 'Submitted' } : task
      )
    );
    handleCloseTaskDetails();
  };


  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed">
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Team Leader Dashboard
          </Typography>
        </Toolbar>
      </AppBar>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3, mt: 8 }}
      >
        <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4">Welcome, Team Leader!</Typography>
                <Button 
                    variant="contained" 
                    startIcon={<AddIcon />}
                    onClick={handleOpenAssignModal}
                >
                    Assign New Task
                </Button>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <TaskList tasks={tasks} onTaskClick={handleViewTaskDetails} />
                </Grid>
                <Grid item xs={12} md={4}>
                    <ProgressChart tasks={tasks} />
                </Grid>
            </Grid>
            
            <AssignTaskModal 
                open={isAssignModalOpen}
                handleClose={handleCloseAssignModal}
                teamMembers={teamMembers}
                onAssign={handleAssignTask}
            />
            
            <TaskDetailModal
                open={isDetailModalOpen}
                handleClose={handleCloseTaskDetails}
                task={selectedTask}
                onSubmit={handleSubmitToAdmin}
            />
        </Container>
      </Box>
    </Box>
  );
};

export default TeamLeaderDashboard;