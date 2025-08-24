import React, { useState } from 'react';
import {
  Modal, Box, Typography, TextField, Button, Select, MenuItem, FormControl, InputLabel
} from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const AssignTaskModal = ({ open, handleClose, teamMembers, onAssign }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [assignee, setAssignee] = useState('');

  const handleSubmit = () => {
    if (!title || !deadline || !assignee) {
        alert("Please fill all required fields.");
        return;
    }
    const newTask = {
      id: Date.now(), // simple unique id
      title,
      description,
      assignedBy: 'Team Leader',
      teamMember: teamMembers.find(m => m.id === assignee)?.name,
      assignedTo: teamMembers.find(m => m.id === assignee)?.name,
      deadline,
      status: 'Pending',
    };
    onAssign(newTask);
    handleClose();
    // Reset form
    setTitle('');
    setDescription('');
    setDeadline('');
    setAssignee('');
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6" component="h2">Assign New Task</Typography>
        <TextField margin="normal" fullWidth label="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <TextField margin="normal" fullWidth label="Description" multiline rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        <TextField margin="normal" fullWidth label="Deadline" type="date" InputLabelProps={{ shrink: true }} value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        <FormControl fullWidth margin="normal">
          <InputLabel>Assign To</InputLabel>
          <Select value={assignee} label="Assign To" onChange={(e) => setAssignee(e.target.value)}>
            {teamMembers.map(member => (
              <MenuItem key={member.id} value={member.id}>{member.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} sx={{ ml: 1 }}>Assign</Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default AssignTaskModal;