# 📊 Sales Analytics Dashboard

![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Fast_Build-646CFF?style=flat&logo=vite&logoColor=white)
![Chakra UI](https://img.shields.io/badge/Chakra_UI-Responsive-319795?style=flat&logo=chakraui&logoColor=white)

A high-performance, interactive sales dashboard built to visualize large datasets and analytics metrics. This frontend application consumes the Analytics Backend API to display real-time transaction trends, aggregations, and performance metrics.

## ✨ Key Features
- **🚀 High-Speed Rendering:** Powered by **Vite** for instant server starts and HMR.
- **📈 Interactive Charts:** **Recharts** implementation for Dual-Axis and Bar charts visualization.
- **Undefined Data Handling:** Robust **AG Grid** integration for sorting, filtering, and managing large datasets.
- **🎨 Modern UI:** Fully responsive and accessible interface built with **Chakra UI**.
- **🔒 Type Safety:** strict **TypeScript** configuration for maintainable and error-free code.

## 🛠️ Tech Stack
| Category | Technology | Usage |
| :--- | :--- | :--- |
| **Core** | [React](https://react.dev/) + [Vite](https://vitejs.dev/) | Component library & Build tool |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Static typing |
| **Styling** | [Chakra UI](https://chakra-ui.com/) | Component library & Theming |
| **Visualization** | [Recharts](https://recharts.org/) | Data visualization graphs |
| **Data Grid** | [AG Grid](https://www.ag-grid.com/) | Advanced data tables |

## 📂 Project Structure
This repository contains the frontend source code nested under `frontend/goTest`.

```text
.
└── frontend
    └── goTest
        ├── src
        │   ├── components
        │   │   ├── BarChart       # Recharts implementation
        │   │   ├── DualAxisChart  # Complex metric visualization
        │   │   ├── DataGrid       # AG Grid tables
        │   │   └── Card           # Metric summary cards
        │   ├── pages
        │   │   └── home           # Main dashboard view
        │   ├── assets             # Static resources
        │   └── App.tsx            # Root component
        ├── package.json           # Dependencies
        └── vite.config.ts         # Vite configuration
