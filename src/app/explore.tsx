/**
 * @file explore.tsx (root)
 * @description Redirects to the authenticated explore screen inside the (main) group.
 *              This file exists only to prevent Expo Router from throwing a 404
 *              if the /explore path is accessed directly.
 */

import { Redirect } from 'expo-router';

export default function ExploreRedirect() {
  return <Redirect href="/(main)/explore" />;
}
