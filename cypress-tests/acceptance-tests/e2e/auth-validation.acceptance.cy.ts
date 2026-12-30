import { signIn } from '../cypressUtils'

const authErrorMessage = 'Sorry, there is a problem with authenticating your request.'

context('Auth source validation (acceptance)', () => {
  it('NOMIS user cannot access the Probation UI', () => {
    cy.visit(Cypress.expose('PROBATION_BASE_URL'))

    cy.env(['USERNAME', 'PASSWORD']).then(({ USERNAME, PASSWORD }) => {
      signIn(USERNAME, PASSWORD)
    })

    cy.contains(authErrorMessage)
  })

  it('DELIUS user cannot access the Prisons UI', () => {
    cy.visit('/')

    cy.env(['PROBATION_USERNAME', 'PROBATION_PASSWORD']).then(({ PROBATION_USERNAME, PROBATION_PASSWORD }) => {
      signIn(PROBATION_USERNAME, PROBATION_PASSWORD)
    })

    cy.contains(authErrorMessage)
  })
})
