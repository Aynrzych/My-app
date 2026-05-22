import pg from 'pg';
const {Pool} = pg

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'ecommerce_db',
    password: '1234',
    port: 5432,
});         

pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('Bağlantı oluşmadı', err.stack);  
    } else {
        console.log('Bağlandı:', res.rows[0]);
    }   
});

export default pool;