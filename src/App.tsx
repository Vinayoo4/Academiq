import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import DeskPage from './modules/desk/DeskPage';
import PartiesList from './pages/PartiesList';
import PartyDetail from './pages/PartyDetail';
import CatalogList from './pages/CatalogList';
import NewTransaction from './pages/NewTransaction';
import TransactionsList from './pages/TransactionsList';
import QrShare from './pages/QrShare';
import Settings from './pages/Settings';
import AppShell from './components/layout/AppShell';
import { repo } from './db/repository';

function App() {
  const [isReady, setIsReady] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(true);

  useEffect(() => {
    repo.getSettings().then(settings => {
      if (settings?.onboardingCompleted) {
        setNeedsOnboarding(false);
      }
      setIsReady(true);
    });
  }, []);

  if (!isReady) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <Router>
      <Switch>
        <Route path="/onboarding">
          {!needsOnboarding ? <Redirect to="/" /> : <Onboarding />}
        </Route>

        <Route path="/">
          {needsOnboarding ? (
            <Redirect to="/onboarding" />
          ) : (
            <AppShell>
              <Switch>
                <Route exact path="/" component={DeskPage} />
                <Route exact path="/parties" component={PartiesList} />
                <Route exact path="/parties/:id" component={PartyDetail} />
                <Route exact path="/catalog" component={CatalogList} />
                <Route exact path="/transactions/new" component={NewTransaction} />
                <Route exact path="/transactions" component={TransactionsList} />
                <Route exact path="/qr" component={QrShare} />
                <Route exact path="/settings" component={Settings} />
              </Switch>
            </AppShell>
          )}
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
