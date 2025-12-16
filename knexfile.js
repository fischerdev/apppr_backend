/**
 * KNEX - BIBLIOTECA QUERY BUILDER 
 * Dados para conexão com banco de dados
 * Author: Jefferson Maes
 * Site: https://digitalprimews.com
 * Version: 0.1
 * Date: 09/10/22
 */

module.exports = {
	client: 'mysql',
	connection: {
		//server : '138.122.155.183',
		database : 'appprdecor',
		user : 'root',
		password : 'password',
		// options: {
		//   port: 5
		// }
	},
	
	// connection: {
	// 	database: 'appprdecor',
	// 	user: 'root',
	// 	password: 'password'
	// },
	pool: {
		min: 2,
		max: 10
	},
	migrations: {
		tableName: 'knex_migrations'
	}
};
