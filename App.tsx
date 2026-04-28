import { StatusBar } from 'expo-status-bar';
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ErrorBoundary } from './src/shared/errors/ErrorBoundary';
import { reportError } from './src/shared/errors/reportError';

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) =>
      reportError(error, {
        scope: 'TanStackQuery',
        kind: 'query',
        queryKey: query.queryKey,
      }),
  }),
  mutationCache: new MutationCache({
    onError: (error, _vars, _ctx, mutation) =>
      reportError(error, {
        scope: 'TanStackQuery',
        kind: 'mutation',
        mutationKey: mutation.options.mutationKey,
      }),
  }),
  defaultOptions: {
    queries: { retry: 1 },
  },
});

export default function App() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <AppNavigator />
          <StatusBar style="dark" />
        </QueryClientProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
