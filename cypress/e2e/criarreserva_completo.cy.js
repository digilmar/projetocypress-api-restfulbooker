/// <reference types="cypress" />

describe('Criar reserva', () => {

    let token = ''

    beforeEach(() => {
        cy.login().then((tokenGerado) => {
            token = tokenGerado
        })
    })

    it('Criar reserva com sucesso logado', () => {

        const criarreserva = {
            firstname: 'José',
            lastname: 'Mario',
            totalprice: 215,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-10-01',
                checkout: '2026-10-15'
            },
            additionalneeds: 'Breakfast'
        }

        cy.request({
            method: 'POST',
            url: '/booking',
            failOnStatusCode: false,
            body: criarreserva
        }).as('resultadocadastro')

        // Pegando o resultado do cadastro para pegar o id
        cy.get('@resultadocadastro').then((resposta_cadastro) => {
            expect(resposta_cadastro.status).to.equal(200)

            const bookingId = resposta_cadastro.body.bookingid
            expect(bookingId).to.be.a('number')

            cy.wrap(bookingId).as('bookingIdCriado')
            cy.log(`Booking ID criado: ${bookingId}`)
        })
    })

    it('Criar reserva sem dados', () => {

        cy.request({
            method: 'POST',
            url: '/booking',
            failOnStatusCode: false,
            body: ''
        }).as('resultadocadastro')

        // Validação da resposta da API quando o body vem vazio
        cy.get('@resultadocadastro').then((resposta_cadastro) => {
            expect(resposta_cadastro.status).to.equal(500)
            expect(resposta_cadastro.body)
                .equal('Internal Server Error')
        })

    })

}) 