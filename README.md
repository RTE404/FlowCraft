# FlowCraft

> A visual drag-and-drop pipeline builder for designing and validating AI/automation workflows.

FlowCraft lets you visually compose pipelines by connecting typed nodes — LLM, Text, API, Math, Filter, Delay, Email, and more — on an interactive canvas. Once built, submit your pipeline to the backend for structural analysis, including node/edge counts and DAG (Directed Acyclic Graph) validation.

---

## Features

- **Drag-and-drop canvas** powered by React Flow with snap-to-grid, minimap, and zoom controls
- **9 built-in node types** — each with typed input/output handles
- **Smart Text node** — auto-detects `{{variable}}` syntax and dynamically generates input handles per variable
- **Pipeline validation** — submit to the FastAPI backend to check if your graph is a valid DAG
- **Animated edges** with smooth-step routing and arrow markers
- **Global state management** via Zustand

---

## Node Types

| Node | Description |
|------|-------------|
| **Input** | Entry point — accepts a name and type (Text / File) |
| **Output** | Exit point — accepts a name and type (Text / File / Image) |
| **LLM** | Large Language Model node with system + prompt inputs |
| **Text** | Free-form text editor with `{{variable}}` handle auto-generation |
| **API** | External API call node |
| **Math** | Mathematical operation node |
| **Filter** | Data filtering node |
| **Delay** | Introduces a timed delay in the pipeline |
| **Email** | Email dispatch node |

---

## Tech Stack

### Frontend
- [React 18](https://react.dev/)
- [React Flow 11](https://reactflow.dev/) — canvas, nodes, edges, handles
- [Zustand](https://github.com/pmndrs/zustand) — global state
- Create React App

### Backend
- [Python 3](https://www.python.org/)
- [FastAPI](https://fastapi.tiangolo.com/) — REST API
- [Uvicorn](https://www.uvicorn.org/) — ASGI server
- [Pydantic](https://docs.pydantic.dev/) — request validation

---

## Project Structure

```
FlowCraft/
├── frontend/
│   ├── public/
│   └── src/
│       ├── nodes/
│       │   ├── BaseNode.js       # Shared node wrapper component
│       │   ├── inputNode.js
│       │   ├── outputNode.js
│       │   ├── llmNode.js
│       │   ├── textNode.js
│       │   ├── apiNode.js
│       │   ├── mathNode.js
│       │   ├── filterNode.js
│       │   ├── delayNode.js
│       │   └── emailNode.js
│       ├── App.js                # Root component
│       ├── ui.js                 # React Flow canvas
│       ├── toolbar.js            # Draggable node palette
│       ├── store.js              # Zustand global state
│       ├── submit.js             # Pipeline submit + API call
│       └── draggableNode.js      # Draggable node wrapper
└── backend/
    └── main.py                   # FastAPI app with DAG validation
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [Python](https://www.python.org/) (v3.8+)
- pip

---

### 1. Clone the repo

```bash
git clone https://github.com/RTE404/FlowCraft.git
cd FlowCraft
```

---

### 2. Run the Backend

```bash
cd backend
pip install fastapi uvicorn pydantic
python main.py
```

The API will be available at **http://localhost:8000**

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check — returns `{ "Ping": "Pong" }` |
| `/pipelines/parse` | POST | Accepts `{ nodes, edges }` and returns node count, edge count, and DAG status |

---

### 3. Run the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

The app will open at **http://localhost:3000**

> Both the frontend and backend must be running simultaneously.

---

## Usage

1. **Drag** any node from the top toolbar onto the canvas
2. **Connect** nodes by dragging from an output handle (right side) to an input handle (left side)
3. In a **Text node**, type `{{variableName}}` — a new input handle is automatically created for that variable
4. Click **Submit** to send the pipeline to the backend and see:
   - Total number of nodes
   - Total number of edges
   - Whether the pipeline is a valid DAG (no cycles)

---

## DAG Validation

The backend uses **Kahn's Algorithm** (topological sort via BFS) to determine whether the submitted pipeline contains cycles. A valid DAG means your pipeline has a clear execution order with no circular dependencies.

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

---

## License

[MIT](https://choosealicense.com/licenses/mit/)
