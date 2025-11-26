from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow frontend port
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory todo list
todos = []

@app.get("/todos")
def get_todos():
    return todos

@app.post("/todos")
def add_todo(item: dict):
    new_todo = {"id": len(todos) + 1, "task": item["task"], "completed": False}
    todos.append(new_todo)
    return new_todo

@app.put("/todos/{todo_id}")
def toggle_todo(todo_id: int):
    for todo in todos:
        if todo["id"] == todo_id:
            todo["completed"] = not todo["completed"]
            return todo
    return {"error": "Todo not found"}

@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int):
    global todos
    todos = [todo for todo in todos if todo["id"] != todo_id]
    return {"message": "Deleted"}
