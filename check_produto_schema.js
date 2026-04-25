import { sequelize } from './backend/config/database.js';
import { Produto } from './backend/models/index.js';

async function check() {
  try {
    const desc = await sequelize.getQueryInterface().describeTable('Produtos');
    console.log('Columns in Produtos:', Object.keys(desc));
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
check();
