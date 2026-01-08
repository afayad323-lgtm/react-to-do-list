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

export default function ToDoList() {
  const { todos, setTodos } = useContext(TodosContext);

  const [inputTitle, setInputTitle] = useState("");
  const mainTodos = todos.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });
  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: inputTitle,
      details: "",
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
    setInputTitle("");
  }

  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="md">
        <Card sx={{ minWidth: 275 }}>
          <CardContent>
            <Typography gutterBottom variant="h2" fontWeight="bold">
              مهامي
              <Divider />
            </Typography>

            {/* start filter buttons */}
            <ToggleButtonGroup
              // value={alignment}
              exclusive
              // onChange={handleAlignment}
              aria-label="text alignment"
              style={{ direction: "ltr", marginTop: "30px" }}
            >
              <ToggleButton value="right">غير المنجز</ToggleButton>
              <ToggleButton value="center">المنجز</ToggleButton>
              <ToggleButton value="left">الكل</ToggleButton>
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
