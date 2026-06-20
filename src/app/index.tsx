import { Redirect } from 'expo-router';

/** Root index — always redirect to login first. */
export default function Index() {
  return <Redirect href="/login" />;
}
