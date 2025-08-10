'use strict'
const bcrypt = require('bcryptjs')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'Users',
      [
        {
          name: 'root',
          email: 'root@gmail.com',
          password: await bcrypt.hash('1111', 10),
          created_at: new Date(),
          updated_at: new Date(),
          is_admin: true
        },
        {
          name: 'user1',
          email: 'user1@gmail.com',
          password: await bcrypt.hash('1111', 10),
          created_at: new Date(),
          updated_at: new Date(),
          is_admin: false
        },
        {
          name: 'user2',
          email: 'user2@gmail.com',
          password: await bcrypt.hash('1111', 10),
          created_at: new Date(),
          updated_at: new Date(),
          is_admin: false
        }
      ],
      {}
    )
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', {})
  }
}
