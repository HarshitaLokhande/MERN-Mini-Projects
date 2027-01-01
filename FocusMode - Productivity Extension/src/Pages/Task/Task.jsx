
import { useEffect, useState, Fragment } from "react";
import { useBrowser } from "../../context/browser-context";
import { quotes } from "../../db";
import {  Todo } from "../../components";
import "./Task.css";

export const Task = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [isTodoOpen, setIsTodoOpen] = useState(false);
  const [taskInput, setTaskInput] = useState("");

  const {
    time,
    name,
    task,
    message,
    textQuote,
    browserDispatch
  } = useBrowser();

  // Generate a random quote
  useEffect(() => {
    const newQuote = quotes[Math.floor(Math.random() * quotes.length)].quote;

    browserDispatch({
      type: "QUOTE",
      payload: newQuote
    });
  }, []);

  // Load today's task
  useEffect(() => {
    const currentTask = localStorage.getItem("task");
    const savedDate = localStorage.getItem("date");
    const today = new Date().getDate();

    if (currentTask && Number(savedDate) === today) {
      browserDispatch({
        type: "TASK",
        payload: currentTask
      });
      setTaskInput(currentTask);
    } else {
      localStorage.removeItem("task");
      localStorage.removeItem("date");
      localStorage.removeItem("checked");

      browserDispatch({
        type: "CLEAR"
      });
    }
  }, []);

  // Load checkbox status
  useEffect(() => {
    const checkedStatus = localStorage.getItem("checked");

    if (checkedStatus === "true") {
      setIsChecked(true);
    } else {
      setIsChecked(false);
    }
  }, []);

  // Clock
  useEffect(() => {
    function clock() {
      const today = new Date();
      const hours = today.getHours();
      const minutes = today.getMinutes();

      const hour = String(hours).padStart(2, "0");
      const minute = String(minutes).padStart(2, "0");

      browserDispatch({
        type: "TIME",
        payload: `${hour}:${minute}`
      });

      browserDispatch({
        type: "MESSAGE",
        payload: hours
      });
    }

    clock();

    const interval = setInterval(clock, 1000);

    return () => clearInterval(interval);
  }, []);

  // Handle task input while typing
  const handleTaskInputChange = (event) => {
    setTaskInput(event.target.value);
  };

  // Submit task
  const handleAddTaskClick = (event) => {
    event.preventDefault();

    const newTask = taskInput.trim();

    if (!newTask) return;

    browserDispatch({
      type: "TASK",
      payload: newTask
    });

    browserDispatch({
      type: "ADD_TASK"
    });

    localStorage.setItem("task", newTask);
    localStorage.setItem("date", new Date().getDate());
  };

  // Complete task
  const handleCompleteTaskChange = (event) => {
    const checked = event.target.checked;

    setIsChecked(checked);
    localStorage.setItem("checked", checked);
  };

  // Clear task
  const handleClear = () => {
    browserDispatch({
      type: "CLEAR"
    });

    setTaskInput("");
    setIsChecked(false);

    localStorage.removeItem("task");
    localStorage.removeItem("checked");
    localStorage.removeItem("date");
  };

  // Toggle Todo
  const handleTodoClick = () => {
    setIsTodoOpen((previous) => !previous);
    localStorage.setItem("todoStatus", !isTodoOpen);
  };

  // Load Todo visibility
  useEffect(() => {
    const todoStatus = localStorage.getItem("todoStatus");

    if (todoStatus === "true") {
      setIsTodoOpen(true);
    } else {
      setIsTodoOpen(false);
    }
  }, []);

  return (
    <div className="task-container d-flex direction-column align-center">



      <span className="time">{time}</span>

      <span className="heading-2 message">
        {message}, {name}
      </span>

      {name !== null && task === null ? (
        <Fragment>

          <span className="heading-3 focus-question">
            What is your main focus for today?
          </span>

          <form
            className="d-flex direction-column task-input"
            onSubmit={handleAddTaskClick}
          >
            <input
              required
              value={taskInput}
              className="input form-input"
              onChange={handleTaskInputChange}
              placeholder="Enter your main focus..."
            />
          </form>

        </Fragment>
      ) : (

        <div className="user-task-container d-flex direction-column align-center gap">

          <span className="heading-2">Today's Focus</span>

          <div className="d-flex align-center justify-center">

            <input
              type="checkbox"
              checked={isChecked}
              className="task-check"
              id="input-check"
              onChange={handleCompleteTaskChange}
            />

            <label
              htmlFor="input-check"
              className={
                isChecked
                  ? "heading-3 label strike-through"
                  : "heading-3 label"
              }
            >
              {task}
            </label>

            <div className="cta d-flex gap">

              <button
                className="feat-btn"
                onClick={handleClear}
              >
                <span className="material-icons-outlined">
                  clear
                </span>
              </button>

            </div>

          </div>
        </div>
      )}

      <div className="quote-container absolute bottom-0 d-flex align-center justify-center">
        <span className="heading-3 quote">{textQuote}</span>
      </div>

      {isTodoOpen && <Todo />}

      <div className="todo-box absolute">
        <button
          className="button todo-btn cursor"
          onClick={handleTodoClick}
        >
          ToDo
        </button>
      </div>

    </div>
  );
};
