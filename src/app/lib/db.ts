import { Pool } from "pg";

const pool = new Pool({
    user: "thetrueg_admin",
    host: "localhost",
    database: "thetrueg_db",
    password: "JVEcxi?@mv%^y)6B",
    port: 5432,
});

export default pool;
