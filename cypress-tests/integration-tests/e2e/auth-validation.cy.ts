import IndexPage from '../../common/pages'
import Page from '../../common/pages/page'

const authErrorMessage = 'Sorry, there is a problem with authenticating your request.'

context('Auth source validation', () => {
  describe('Prisons app (requires NOMIS)', () => {
    beforeEach(() => {
      Cypress.config('baseUrl', Cypress.expose('prisonBaseUrl'))
      cy.task('reset')
      cy.task('stubDefinitions')
      cy.task('stubDefinition')
      cy.task('stubUserCaseload')
      cy.task('stubProductCollections')
    })

    afterEach(() => {
      Cypress.config('baseUrl', Cypress.expose('prisonBaseUrl'))
    })

    it('allows a NOMIS user', () => {
      cy.task('stubSignIn', 'nomis')
      cy.task('stubAuthUser', { authSource: 'nomis' })
      cy.signIn()
      Page.verifyOnPage(IndexPage)
    })

    it('blocks a DELIUS user', () => {
      cy.task('stubSignIn', 'delius')
      cy.task('stubAuthUser', { authSource: 'delius' })
      cy.signIn({ failOnStatusCode: false })
      cy.contains(authErrorMessage)
      cy.contains('a', 'Go to digital services home page').should('exist')
    })
  })

  describe('Probation app (requires DELIUS)', () => {
    beforeEach(() => {
      Cypress.config('baseUrl', Cypress.expose('probationBaseUrl'))
      cy.task('reset')
      cy.task('stubDefinitions')
      cy.task('stubDefinition')
      cy.task('stubProductCollections')
      cy.task('stubProbationComponents')
    })

    afterEach(() => {
      Cypress.config('baseUrl', Cypress.expose('prisonBaseUrl'))
    })

    it('allows a DELIUS user', () => {
      cy.task('stubSignIn', 'delius')
      cy.task('stubAuthUser', { authSource: 'delius' })
      cy.signIn()
      Page.verifyOnPage(IndexPage)
    })

    it('blocks a NOMIS user', () => {
      cy.task('stubSignIn', 'nomis')
      cy.task('stubAuthUser', { authSource: 'nomis' })
      cy.signIn({ failOnStatusCode: false })
      cy.contains(authErrorMessage)
      cy.contains('a', 'Go to digital services home page').should('not.exist')
    })
  })
})
