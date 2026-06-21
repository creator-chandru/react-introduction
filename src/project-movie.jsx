import { createRoot } from 'react-dom/client';
import { Header,Movie, App } from '../components/components-movie.jsx';
const root = createRoot(document.querySelector('#root'));
root.render(
    <>
        <Header />
        <App />
    </>
);