import psycopg2


def get_connection():
    try:
        connection = psycopg2.connect(
            host="localhost",
            database="resume_db",
            user="nilaysingh",
            password="",
            port=5432
        )

        print("Database connected successfully!")
        return connection

    except Exception as e:
        print("Database connection failed:", e)
        return None


if __name__ == "__main__":
    conn = get_connection()

    if conn:
        conn.close()
        print("Connection closed.")