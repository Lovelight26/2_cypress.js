import * as data from "../helpers/default_data_login-qa-studio.json"
import * as main_page from "../locators/main_page.json";
import * as password_recovery_page from "../locators/password_recovery_page.json"
import * as result_page from "../locators/result_page.json"

describe('ПРОВЕРКА АВТОРИЗАЦИИ', function () {

    beforeEach('Начало теста', function () {
         cy.visit('/');
           });
    afterEach('Конец теста', function () {
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');
        });

    it('Верный логин и верный пароль', function () {
         cy.get(main_page.email).type(data.login);
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();

         cy.get(result_page.title).contains('Авторизация прошла успешно').should('be.visible');
     })

    it('Восстановление пароля', function () {
         cy.get(main_page.forgot_password_btn).click();

         cy.get(password_recovery_page.email).type(data.login);
         cy.get(password_recovery_page.send_button).click();

         cy.get(result_page.title).contains('Успешно отправили пароль на e-mail').should('be.visible');
     })

    it('Верный логин и неверный пароль', function () {
         cy.get(main_page.email).type(data.login);
         cy.get(main_page.password).type('трынбрын');
         cy.get(main_page.login_button).click();

         cy.get(result_page.title).contains('Такого логина или пароля нет').should('be.visible');
     })

    it('Неверный логин и верный пароль', function () {
         cy.get(main_page.email).type('piu@miu.ru');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();

         cy.get(result_page.title).contains('Такого логина или пароля нет').should('be.visible');
     })

    it('Проблема валидации', function () {
         cy.get(main_page.email).type('germandolnikov.ru');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();

         cy.get(result_page.title).contains('Нужно исправить проблему валидации').should('be.visible');
     })

    it('Приведение к строчным буквам в логине', function () {
         cy.get(main_page.email).type('GerMan@Dolnikov.ru');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();

         cy.get(result_page.title).contains('Авторизация прошла успешно').should('be.visible');
     })

 }) 
