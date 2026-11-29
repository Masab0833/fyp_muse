import { router } from 'expo-router';
import SignupForm from '../src/components/SignupForm';

// Thin route: the screen lives in SignupForm so it can be tested
// without the router. A correct signup replaces the stack with home.
export default function Signup() {
  return (
    <SignupForm
      onSignedUp={() => router.replace('/home')}
      onBackToLogin={() => router.replace('/login')}
    />
  );
}
