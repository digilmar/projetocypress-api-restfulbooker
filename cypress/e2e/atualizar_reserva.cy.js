/// <reference types="cypress" />

describe('Atualizar reserva', () => {

    var token = ''
    var codigoReserva = ''

    before('Login', () => {
        cy.request({
            method: 'POST',
            url: '/auth',
            body: {
                "username": "admin",
                "password": "password123"
            },
            // O .then() Significa então, 
        }).then((resultado) => {
            // Validar a resposta
            expect(resultado.status).to.equal(200)
            token = resultado.body.token
        })
    })

    beforeEach('Criar reserva', () => {
        cy.request({
            method: 'POST',
            url: '/booking',
            body: {
                "firstname": "José",
                "lastname": "Mario",
                "totalprice": 500,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2026-10-01",
                    "checkout": "2026-10-15"
                },
                "additionalneeds": "Breakfast"
            },
        }).then((resultado) => {
            expect(resultado.status).to.equal(200)
            expect(resultado.body.bookingid).to.be.a('number')
            expect(resultado.body.booking.totalprice).to.eql(500)
            codigoReserva = resultado.body.bookingid            
        })

    })

    it('Atualização de reserva com login', () => {
        //console.log('Executou o teste' + token)
        cy.request({
            method: 'PUT',
            url: `/booking/${codigoReserva}`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': 'token=' + token
            },
            body: {
                "firstname": "Alterado Rodrigo",
                "lastname": "Alterado Faria",
                "totalprice": 300,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2026-10-01",
                    "checkout": "2026-10-15"
                },
                "additionalneeds": "Breakfast"
            },
        }).then((resultado) => {
            expect(resultado.status).to.equal(200)
            expect(resultado.body.totalprice).to.eql(300)

        })

    })

    it('Atualização de reserva sem token', () => {
        //console.log('Executou o teste' + token)
        cy.request({
            method: 'PUT',
            url: `/booking/${codigoReserva}`,
            failOnStatusCode: false,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: {
                "firstname": "Alterado",
                "lastname": "Sem autenticacao",
                "totalprice": 300,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2026-10-01",
                    "checkout": "2026-10-15"
                },
                "additionalneeds": "Breakfast"
            },
        }).then((resultado) => {
            expect(resultado.status).to.equal(403)

        })


    })

    it('Atualização de reserva com token inválido', () => {
        //console.log('Executou o teste' + token)
        cy.request({
            method: 'PUT',
            url: `/booking/${codigoReserva}`,
            failOnStatusCode: false,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': 'token=123333',
            },
            body: {
                "firstname": "Alterado",
                "lastname": "Sem autenticacao",
                "totalprice": 300,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2026-10-01",
                    "checkout": "2026-10-15"
                },
                "additionalneeds": "Breakfast"
            },
        }).then((resultado) => {
            expect(resultado.status).to.equal(403)

        })


    })
})