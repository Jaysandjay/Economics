import { useRoutes, useLocation } from 'react-router'
import routes from '~react-pages'
import Nav from './components/Nav';
import SideNav from './components/SideNav';
import data from './cardData';
import './App.css'

// Check if the current path is a lesson page (not the home/dashboard)
function useIsLessonPage() {
  const location = useLocation();
  const allPaths = data.flatMap(m => Object.values(m.links));
  return allPaths.includes(location.pathname);
}

function AppLayout() {
  const element = useRoutes(routes);
  const isLesson = useIsLessonPage();

  return (
    <div className="app-shell">
      <Nav />
      <div className={`app-body${isLesson ? " app-body--lesson" : ""}`}>
        {isLesson && <SideNav />}
        <main className={isLesson ? "app-content--lesson" : "app-content--home"}>
          {element}
        </main>
      </div>
    </div>
  );
}

function App() {
  return <AppLayout />;
}

export default App
