/// <reference types="cypress" />

describe('Login', () => {
    it('Login com sucesso', () => {
        //Request
        cy.request({
            method: 'POST',
            url: '/auth',
            body: {
                    "username" : "admin",
                    "password" : "password123"
            },
            // O .then() Significa então, 
        }).then((resultado) => { 
            // Validar a resposta
            expect(resultado.status).to.equal(200)
            expect(resultado.body.token).not.to.empty                        

        })
    })
            
    it('Login com senha errada', () => {
        //Request
        cy.request({
            method: 'POST',
            url: '/auth',
            body: {
                    "username" : "admin",
                    "password" : "123"
            },
            // O .then() Significa então, 
        }).then((resultado) => { 
            // Validar a resposta
            expect(resultado.status).to.equal(200)
            expect(resultado.body.reason).to.equal('Bad credentials')                        

        })
    })

        it('Login com username errado', () => {
        //Request
        cy.request({
            method: 'POST',
            url: '/auth',
            body: {
                    "username" : "123",
                    "password" : "password123"
            },
            // O .then() Significa então, 
        }).then((resultado) => { 
            // Validar a resposta
            expect(resultado.status).to.equal(200)
            expect(resultado.body.reason).to.equal('Bad credentials')                        

        })
    })
})
