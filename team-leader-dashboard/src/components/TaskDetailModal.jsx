import React from 'react';
import { Modal, Box, Typography, Button, Divider, Chip } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const TaskDetailModal = ({ open, handleClose, task, onSubmit }) => {
  if (!task) return null;

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h5" component="h2">{task.title}</Typography>
        <Chip label={task.status} color="primary" sx={{ my: 1 }} />
        <Divider sx={{ my: 2 }} />
        <Typography variant="body1"><strong>Description:</strong> {task.description}</Typography>
        <Typography variant="body1" sx={{ mt: 1 }}><strong>Assigned to:</strong> {task.teamMember}</Typography>
        <Typography variant="body1" sx={{ mt: 1 }}><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</Typography>
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={handleClose}>Close</Button>
          {task.status === 'Completed' && (
            <Button variant="contained" color="success" onClick={() => onSubmit(task.id)} sx={{ ml: 1 }}>
              Submit to Admin
            </Button>
          )}
        </Box>
      </Box>
    </Modal>
  );
};

export default TaskDetailModal;