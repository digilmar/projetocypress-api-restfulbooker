/// <reference types="cypress" />

describe('Criar reserva', () => {

    let token = ''

    beforeEach(() => {
        cy.login().then((tokenGerado) => {
            token = tokenGerado
        })
    })

    it('Criar reserva com sucesso logado', () => {
        cy.request({
            method: 'POST',
            url: '/booking',
            body: {
                "firstname": "José",
                "lastname": "Mario",
                "totalprice": 215,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2026-10-01",
                    "checkout": "2026-10-15"
                },
                "additionalneeds": "Breakfast"
            },
        }).then((resultado) => {
            expect(resultado.status).to.equal(200)

            const bookingId = resultado.body.bookingid
            expect(bookingId).to.be.a('number')

            cy.wrap(bookingId).as('bookingIdCriado')
            cy.log(`Booking ID criado: ${bookingId}`)
        })
    })

}) 