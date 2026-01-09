import Card from "@mui/material/Card";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/Check";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useContext, useState } from "react";
import { TodosContext } from "../TodosContext";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

export default function Todo({ todo }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo, setUpdateTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  const { todos, setTodos } = useContext(TodosContext);
  function handleCheckButton() {
    const updateTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updateTodos);
    localStorage.setItem("todos", JSON.stringify(updateTodos));
  }

  function handleDeleteButton() {
    setShowDeleteDialog(true);
  }
  function handleUpdateButton() {
    setShowUpdateDialog(true);
  }
  function updateButton() {
    const updatTodo = todos.map((t) =>
      t.id === todo.id
        ? { ...t, title: updatedTodo.title, details: updatedTodo.details }
        : t
    );

    setTodos(updatTodo);
    setShowUpdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatTodo));
  }
  function deleteButton() {
    const delTodo = todos.filter((t) => t.id !== todo.id);
    setTodos(delTodo);
    localStorage.setItem("todos", JSON.stringify(delTodo));
  }
  return (
    <>
      {/*del modal */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متأكد من حذف هذه المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            اذا قمت بالحذف لا يمكنك التراجع
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)}>تراجع</Button>
          <Button autoFocus onClick={deleteButton}>
            موافق
          </Button>
        </DialogActions>
      </Dialog>
      {/*del modal */}

      {/* update modal */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">تعديل المهمة</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => {
              setUpdateTodo({ ...updatedTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="تفاصيل المهمة"
            fullWidth
            variant="standard"
            value={updatedTodo.details}
            onChange={(e) => {
              setUpdateTodo({ ...updatedTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowUpdateDialog(false)}>تراجع</Button>
          <Button autoFocus onClick={updateButton}>
            موافق
          </Button>
        </DialogActions>
      </Dialog>

      {/* update modal */}
      <Card
        className="TodoCard"
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: "20px",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={6}>
              <Typography
                gutterBottom
                sx={{
                  textAlign: "right",
                  fontSize: "15px",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                gutterBottom
                sx={{ textAlign: "right", fontSize: "10px" }}
              >
                {todo.details}
              </Typography>
            </Grid>
            {/* start buttons */}
            <Grid size={6} display="flex" justifyContent="space-around" gap={1}>
              <IconButton
                aria-label="delete"
                className="iconButton"
                style={{
                  color: "#8bc34a",
                  background: todo.isCompleted ? "green" : "white",
                  border: "3px solid #8bc34a",
                }}
                onClick={() => {
                  handleCheckButton();
                }}
              >
                <CheckIcon fontSize="small" />
              </IconButton>
              <IconButton
                aria-label="delete"
                className="iconButton"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "3px solid #1769aa",
                }}
                onClick={() => {
                  handleUpdateButton();
                }}
              >
                <EditOutlinedIcon fontSize="small" />
              </IconButton>
              <IconButton
                aria-label="delete"
                className="iconButton"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "3px solid #b23c17",
                }}
                onClick={() => {
                  handleDeleteButton();
                }}
              >
                <DeleteOutlineOutlinedIcon fontSize="small" />
              </IconButton>
            </Grid>
          </Grid>
          {/* end buttons */}
        </CardContent>
      </Card>
    </>
  );
}
