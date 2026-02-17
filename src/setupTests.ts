import "@testing-library/jest-dom/vitest";

// Mock ResizeObserver for chart components (Recharts)
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver = ResizeObserverMock as any;
