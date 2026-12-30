import IndexPage from '../../common/pages'
import Page from '../../common/pages/page'
import RequestPage from '../../common/pages/requestPage'
import { signIn } from '../cypressUtils'

context('home/catalogue page smoke tests', () => {
  it('should show the reports list', () => {
    cy.visit('/')

    cy.env(['USERNAME', 'PASSWORD']).then(({ USERNAME, PASSWORD }) => {
      signIn(USERNAME, PASSWORD)
    })

    cy.visit('/')
    const indexPage = Page.verifyOnPage(IndexPage)
    indexPage.reportTable().contains('Test Report')
  })

  it('should take me to the reports page when clicking the reports card', () => {
    cy.visit('/')

    cy.env(['USERNAME', 'PASSWORD']).then(({ USERNAME, PASSWORD }) => {
      signIn(USERNAME, PASSWORD)
    })

    cy.visit('/')
    const verifyPage = Page.verifyOnPage(IndexPage)
    verifyPage.reportLinks().first().click()
    new RequestPage().checkOnPage()
  })
})
