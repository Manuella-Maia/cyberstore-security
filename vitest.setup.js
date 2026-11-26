import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';

// Limpa o DOM e os mocks automaticamente após cada teste
afterEach(() => {
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    localStorage.clear();
    sessionStorage.clear();
    vi.restoreAllMocks();
});
