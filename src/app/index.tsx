import { Redirect } from 'expo-router';
import { useAuth } from '@/context/auth';

export default function Index() {
  const { user } = useAuth();
  return user ? <Redirect href="/(tabs)/" /> : <Redirect href="/(auth)/login" />;
}