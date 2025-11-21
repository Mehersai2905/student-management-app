import mysql.connector

def get_db():
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="2003",
        database="studentdb"
    )
    return db
