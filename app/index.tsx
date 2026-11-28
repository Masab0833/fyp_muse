import { router } from 'expo-router';
import SplashScreen from '../src/components/SplashScreen';

// First screen of the app: the logo animation, then on to login.
export default function Index() {
  return <SplashScreen onFinish={() => router.replace('/login')} />;
}
