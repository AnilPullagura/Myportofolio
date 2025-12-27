import {Route, Switch} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'

import './App.css'

const App = () => (
  <>
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/about" component={About} />
      <Route exact path="/projects" component={Projects} />
    </Switch>
  </>
)

export default App
