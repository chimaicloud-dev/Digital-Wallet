import { useEffect } from 'react';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import Welcome from '@/pages/Welcome';
import Register from '@/pages/Register';
import MiningStart from '@/pages/MiningStart';
import Dashboard from '@/pages/Dashboard';
import Transactions from '@/pages/Transactions';
import WithdrawCode from '@/pages/WithdrawCode';
import Withdraw from '@/pages/Withdraw';
import BuyCode from '@/pages/BuyCode';
import PaymentFailed from '@/pages/PaymentFailed';
import Plans from '@/pages/Plans';
import BuyPlan from '@/pages/BuyPlan';
import PaymentSuccess from '@/pages/PaymentSuccess';
import Login from '@/pages/Login';
import { getUser } from '@/store/user';

function RootRedirect() {
  const [, setLocation] = useLocation();
  
  useEffect(() => {
    setLocation("/welcome");
  }, [setLocation]);

  return <div className="min-h-screen bg-[#f5f5f5]" />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={RootRedirect} />
      <Route path="/welcome" component={Welcome} />
      <Route path="/register" component={Register} />
      <Route path="/mining-start" component={MiningStart} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/transactions" component={Transactions} />
      <Route path="/withdraw" component={Withdraw} />
      <Route path="/withdraw-code" component={WithdrawCode} />
      <Route path="/buy-code" component={BuyCode} />
      <Route path="/payment-failed" component={PaymentFailed} />
      <Route path="/plans" component={Plans} />
      <Route path="/buy-plan" component={BuyPlan} />
      <Route path="/payment-success" component={PaymentSuccess} />
      <Route path="/login" component={Login} />
      <Route>
        {() => (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold">404 - Not Found</h1>
            </div>
          </div>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  );
}

export default App;
