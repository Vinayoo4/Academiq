import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Editor from './pages/Editor';
import ProfileView from './pages/ProfileView';
import { Admin } from './pages/Admin';

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <Editor />
        </Route>
        <Route path="/admin">
          <Admin />
        </Route>
        <Route path="/:slug">
          <ProfileView />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
