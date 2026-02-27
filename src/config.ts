export const config = {
  port: 3000,                   
  env: process.env.NODE_ENV || "development", 
  jwtSecret: process.env.JWT_SECRET || "supersecretkey", 
  db: {
    type: "memory",            
    url: process.env.DATABASE_URL || ""
  }
}