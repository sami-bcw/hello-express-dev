# Hello Express Dev Project

A minimal Node.js Express project with TypeScript that logs "Hello, World!" to the console when `npm run dev` is executed.

## Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```

## Run

1.  **Build and Run in Development**:
    ```bash
    npm run dev
    ```
    This command will:
    *   Compile the TypeScript files from `src/` into `dist/`.
    *   Start the Express server, which will log "Server running at http://localhost:3000" and "Hello, World! (printed to console)" to your terminal.
    *   Open `http://localhost:3000` in your browser to see "Hello, World! from Express!".

2.  **Build only**:
    ```bash
    npm run build
    ```

3.  **Start production server (after build)**:
    ```bash
    npm run start
    ```