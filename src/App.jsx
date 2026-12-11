import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Curriculum from './pages/Curriculum.jsx'
import Technologies from './pages/Technologies.jsx'
import Teachers from './pages/Teachers.jsx'
import Career from './pages/Career.jsx'
import Projects from './pages/Projects.jsx'
import News from './pages/News.jsx'
import NewsDetail from './pages/NewsDetail.jsx'
import Admission from './pages/Admission.jsx'
import Contacts from './pages/Contacts.jsx'
import Quiz from './pages/Quiz.jsx'
import NotFound from './pages/NotFound.jsx'

// Все страницы сайта. Layout — общая шапка и подвал, страницы подставляются внутрь.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="curriculum" element={<Curriculum />} />
        <Route path="technologies" element={<Technologies />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="career" element={<Career />} />
        <Route path="projects" element={<Projects />} />
        <Route path="news" element={<News />} />
        <Route path="news/:id" element={<NewsDetail />} />
        <Route path="admission" element={<Admission />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
