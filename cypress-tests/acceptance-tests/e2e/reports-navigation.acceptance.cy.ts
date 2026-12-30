import IndexPage from '../../common/pages'
import Page from '../../common/pages/page'
import { signIn } from '../cypressUtils'

context('report navigation smoke tests', () => {
  it('should have a breadcrumb on the list page back to the home page', () => {
    cy.visit('/')

    cy.env(['USERNAME', 'PASSWORD']).then(({ USERNAME, PASSWORD }) => {
      signIn(USERNAME, PASSWORD)
    })

    cy.visit('/')

    const indexPage = Page.verifyOnPage(IndexPage)
    indexPage.reportLinks().first().click()
    cy.get(`a.govuk-breadcrumbs__link`).contains('Digital Prison Reporting')
  })
})
