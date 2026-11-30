# Visual Log - Free log visualizer with filters and more

## About
This project was created with frustrated debuggers in mind. The app can help with all types of logs: it selects errors, warnings, etc. The program also filters and selects user-typed phrases, the debugger can pin incidents in the code, and the app uses a free AI model in the inspector.

## Tech Stack
1. HTML,
2. CSS,
3. JS,
4. TS,
5. Node.js,
6. Tailwind,
7. React

## How to launch the project locally? Tutorial.
- First, you need to have **Node.js** installed on your device. If you don't have it, download it from the [Official Node.js website](https://nodejs.org).
- Also, make sure you have **Git** on your device to pull the project locally.
- Once you have Git, clone the repository:
  ```bash
  git clone https://github.com
  ```

## Installation
**First, make sure the *How to launch the project locally* section is done**
  1. Go to the frontend folder and install dependencies:
      ```bash
      cd frontend/VisualLog
      npm install
      ```
  2. In the other terminal, go to the backend folder and install dependencies:
      ```bash
      cd backend
      npm install
      ```
  3. **Configure Environment Variables & Server URL (NOTE: You don't need to do this, this is only for AI)**
   * **Backend Configuration:** Go to the backend folder (`cd backend`). Find the `env.example` file, open it, and enter your Groq API key.
     ```env
      GROQ_API_KEY=
     ```
   * Next, **go to ``/Frontend/VisualLog/src/components/Analyze/AnalyzeMainComponents/Inspector.tsx``, find line **420**, and change the server address variable to your backend server URL:**
   ```tsx
      const serverAddress = 'http://192.168.100.100:3000'; // HERE! You must change it to your backend server address!!!
   ```

4. **Launch the Application:**
   Open two separate terminal windows to run both services simultaneously.
   * **In the frontend terminal:**
     ```bash
     npm run dev
     ```
   * **In the backend terminal:**
     ```bash
     node server.js
     ```
     *(Note: If you change the `.env` configuration later, remember to restart the Node server by stopping it and running `node server.js` again. React restarts automatically).*

**I hope it works! Thanks for using our app!**

## 📄 License
This project is licensed under the **GNU GPLv3 License** - see the [LICENSE](LICENSE/GNUGPLv3License.txt) file for details.
Copyright © 2026 AveniroxTM. The project is available as open-source under this license.

**Have a nice day/night and have fun with our app!**   
*Avenirox Team*
