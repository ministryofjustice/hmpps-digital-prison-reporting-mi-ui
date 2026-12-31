import AuthSignInPage from '../common/pages/authSignIn'
import Page from '../common/pages/page'

export const signIn = (username: string, password: string) => {
  cy.get('#sign-in-other').click()
  const page = Page.verifyOnPage(AuthSignInPage)
  page.usernameInput().type(username)
  page.passwordInput().type(password)
  page.signInButton().click()
}
