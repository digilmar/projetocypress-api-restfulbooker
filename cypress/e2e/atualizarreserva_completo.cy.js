/// <reference types="cypress" />

describe('Atualizar reserva', () => {

    const criarreserva = {
        firstname: 'José',
        lastname: 'Mario',
        totalprice: 215,
        depositpaid: true,
        bookingdates: {
            checkin: '2026-09-01',
            checkout: '2026-09-15'
        },
        additionalneeds: 'Breakfast'
    }

    let token = ''

    beforeEach(() => {
        cy.login().then((tokenGerado) => {
            token = tokenGerado
        })
    })

    it('Atualizar reserva com sucesso logado', () => {


        const dados_update = {
            firstname: 'Marcelo',
            lastname: 'Giroto',
            totalprice: 350,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-10-02',
                checkout: '2026-10-10'
            },
            additionalneeds: 'Café da manhã'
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

            cy.request({
                method: 'PUT',
                url: `/booking/${resposta_cadastro.body.bookingid}`,
                headers: {
                    Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM=",
                },
                body: dados_update,
            }).as('resultadoupdate')

            // Validação do update
            cy.get('@resultadoupdate').then((resposta_upate) => {
                expect(resposta_upate.status).to.equal(200)

            })
        })
    })

    it('Atualizar reserva sem dados', () => {

        cy.request({
            method: 'POST',
            url: '/booking',
            failOnStatusCode: false,
            body: criarreserva
        }).as('resultadocadastro')

        cy.get('@resultadocadastro').then((resposta_cadastro) => {
            expect(resposta_cadastro.status).to.equal(200)

            cy.request({
                method: 'PUT',
                url: `/booking/${resposta_cadastro.body.bookingid}`,
                failOnStatusCode: false,
                headers: {
                    Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=',
                },
                body: ''
            }).as('resultadoatualizacao')

            // Validação da resposta da API quando o body vem vazio
            cy.get('@resultadoatualizacao').then((resposta_atualizacao) => {
                expect(resposta_atualizacao.status).to.equal(400)
                expect(resposta_atualizacao.body).to.equal('Bad Request')
            })
        })

    })

})