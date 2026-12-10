import * as Sentry from '@sentry/node'
import config from './config'

if (config.sentry.dsn) {
  Sentry.init({
    ...(config.sentry.RELEASE_GIT_SHA && { release: config.sentry.RELEASE_GIT_SHA }),
    dsn: config.sentry.dsn,
    environment: config.environmentName,
    tracesSampleRate: config.sentry.tracesSampleRate,
    integrations: [Sentry.httpIntegration({ spans: false })],
    dataCollection: {
      cookies: false,
      userInfo: false,
      urlQueryParams: { deny: ['user', 'username', 'email', 'password', 'token', 'access_token', 'refresh_token'] },
      httpBodies: ['incomingRequest', 'outgoingRequest', 'incomingResponse', 'outgoingResponse'],
      httpHeaders: {
        request: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
        response: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
      },
      databaseQueryData: false,
      genAI: { inputs: false, outputs: false },
      graphQL: { document: false, variables: false },
    },
  })
}
