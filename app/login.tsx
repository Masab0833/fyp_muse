import { router } from 'expo-router';
import LoginForm from '../src/components/LoginForm';

// Thin route: the screen lives in LoginForm so it can be tested
// without the router. A correct login replaces the stack with home.
export default function Login() {
  return (
    <LoginForm
      onLoggedIn={() => router.replace('/home')}
      onCreateAccount={() => router.push('/signup')}
    />
  );
}
