# AI Task Manager

A full-stack task management web application built with **React**, **Node.js**, **Express**, **MySQL**, and **AI**. Organize projects, track tasks across statuses, and use AI to break complex goals into actionable subtasks and smart priorities.

## Features

- **User Authentication:** Secure registration and login with protected user workspaces.
- **Task & Project Management:** Create, edit, filter, and delete tasks with status tracking (`To Do`, `In Progress`, `Done`), priority levels, and due dates.
- **AI Task Breakdown:** Enter a high-level goal and automatically generate structured subtasks with estimated priorities.
- **AI Daily Planner:** Get smart suggestions on which tasks to tackle first based on deadlines and workload.
- **Persistent Storage:** Relational MySQL database storing users, projects, tasks, and subtasks.

## Tech Stack

- **Frontend:** React, JavaScript (ES6+), HTML5, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MySQL (`mysql2`)
- **AI Integration:** LLM API (server-side structured JSON responses)

## Project Structure

```text
task-manager-ai/
├── frontend/          # React user interface
├── backend/           # Express REST API & MySQL queries
├── .gitignore
└── README.md