import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { useContext } from "react";
import { TodosContext } from "../TodosContext";
import { v4 as uuidv4 } from "uuid";
import { useEffect } from "react";

export default function ToDoList() {
  //

  const { todos, setTodos } = useContext(TodosContext);
  let todosToBeRendered = todos;
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });
  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });
  if (displayedTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todosToBeRendered = notCompletedTodos;
  }

  const [inputTitle, setInputTitle] = useState("");

  const mainTodos = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storageTodos);
  }, []);
  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: inputTitle,
      details: "",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setInputTitle("");
  }

  //filteration arrays

  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="md">
        <Card
          sx={{ minWidth: 275 }}
          style={{ maxHeight: "80vh", overflow: "scroll" }}
        >
          <CardContent>
            <Typography gutterBottom variant="h2" fontWeight="bold">
              مهامي
              <Divider />
            </Typography>

            {/* start filter buttons */}
            <ToggleButtonGroup
              color="primary"
              value={displayedTodosType}
              exclusive
              onChange={changeDisplayedType}
              aria-label="text alignment"
              style={{ direction: "ltr", marginTop: "30px" }}
            >
              <ToggleButton value="non-completed">غير المنجز</ToggleButton>
              <ToggleButton value="completed">المنجز</ToggleButton>
              <ToggleButton value="all">الكل</ToggleButton>
            </ToggleButtonGroup>
            {/* end filter buttons */}

            {/* start todos */}
            {mainTodos}

            {/* end todos */}

            {/* input + button */}
            <Grid container spacing={2} style={{ marginTop: "10px" }}>
              <Grid size={8}>
                <TextField
                  id="outlined-basic"
                  label="المهمة"
                  variant="outlined"
                  value={inputTitle}
                  onChange={(e) => {
                    setInputTitle(e.target.value);
                  }}
                />
              </Grid>
              <Grid size={4}>
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={() => {
                    handleAddClick();
                  }}
                  disabled={inputTitle.length == 0}
                >
                  اضافة
                </Button>
              </Grid>
            </Grid>

            {/* input + button */}
          </CardContent>
        </Card>
      </Container>
    </React.Fragment>
  );
}
