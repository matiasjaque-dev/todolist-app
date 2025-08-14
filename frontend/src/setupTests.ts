import "@testing-library/jest-dom";

// Mock environment variables para Vite
global.import = {
  meta: {
    env: {
      VITE_API_URL: "http://localhost:3001",
    },
  },
} as any;
