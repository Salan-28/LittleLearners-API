'use strict'
const titles = ['Alphabets', 'Numbers', 'Colours', 'Animals', 'Shapes', 'Fruits', 'Vegetables']

module.exports = {
  async up(queryInterface) {
    const now = new Date()
    await queryInterface.bulkInsert('modules', titles.map((title) => ({
      title,
      slug: title.toLowerCase(),
      description: `Learn about ${title.toLowerCase()}`,
      createdAt: now,
      updatedAt: now,
    })))
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('modules', { slug: titles.map((t) => t.toLowerCase()) })
  },
}
