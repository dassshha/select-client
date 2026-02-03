import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { App } from '@/components/app';

const container = document.getElementById('root');
if (!container) {
    throw new Error('Корневой элемент не найден!');
}

createRoot(container).render(
    <Provider store={store}>
        <App />
    </Provider>
);
