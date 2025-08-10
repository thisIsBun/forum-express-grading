'use strict'
const faker = require('faker')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Restaurants', Array.from({ length: 50 }, () => {
      return {
        name: faker.name.findName(),
        tel: faker.phone.phoneNumber(),
        opening_hours: '08:00',
        description: faker.lorem.text(),
        address: faker.address.streetAddress(),
        image: `https://picsum.photos/160/160?random=${Math.round(Math.random() * 100)}`,
        created_at: new Date(),
        updated_at: new Date()
      }
    }), {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Restaurants', null, {})
  }
}
