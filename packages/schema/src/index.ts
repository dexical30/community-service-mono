export * from './user.schema'
export * from './auth.schema'
export * from './post.schema'

export const schema = `
  ${import('./user.schema').then(m => m.userGraphQLSchema)}
  ${import('./auth.schema').then(m => m.authGraphQLSchema)}
  ${import('./post.schema').then(m => m.postGraphQLSchema)}
`
