/// <reference types="cypress" />

describe('Deletar reserva', () => {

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
    
    let token = ''

    beforeEach(() => {
        cy.login().then((tokenGerado) => {
            token = tokenGerado
        })
    })

    it('Deletar reserva com sucesso logado', () => {

        cy.request({
            method: 'POST',
            url: '/booking',
            failOnStatusCode: false,
            body: criarreserva
        }).as('resultadocadastro')

        // Pegando o resultado do cadastro para pegar o id
        cy.get('@resultadocadastro').then((resposta_cadastro) => {
            expect(resposta_cadastro.status).to.equal(200)

            cy.request({
                method: 'DELETE',
                url: `/booking/${resposta_cadastro.body.bookingid}`,
                failOnStatusCode: false,
                headers: {
                    Cookie: `token=${token}`,
                },
            }).as('resultadodelete')

            // Validação do delete
            cy.get('@resultadodelete').then((resposta_delete) => {
                expect(resposta_delete.status).to.equal(201)
            })
        })
    })

    it('Deletar reserva sem estar logado', () => {
        //Request
        cy.request({
            method: 'DELETE',
            url: '/booking/1295',
            failOnStatusCode: false
            // O .then() Significa então, 
        }).then((resultado) => { 
            // Validar a resposta
            expect(resultado.status).to.equal(403)                               

        })
    })

}) 