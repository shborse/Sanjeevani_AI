import sqlite3
import os

DB_PATH = os.path.join(
    os.path.dirname(__file__),
    "..",
    "database",
    "consultations.db"
)

os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

conn = sqlite3.connect(DB_PATH, check_same_thread=False)
conn.row_factory = sqlite3.Row

cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS consultations(

id INTEGER PRIMARY KEY AUTOINCREMENT,

filename TEXT,

transcript TEXT,

translation TEXT,

timestamp DATETIME DEFAULT CURRENT_TIMESTAMP

)
""")

conn.commit()


def save_consultation(filename, transcript, translation):

    cursor.execute(
        """
        INSERT INTO consultations
        (filename, transcript, translation)

        VALUES (?,?,?)
        """,

        (filename, transcript, translation)
    )

    conn.commit()

    return cursor.lastrowid


def get_all_consultations():

    cursor.execute("""
        SELECT *
        FROM consultations
        ORDER BY id DESC
    """)

    return [dict(row) for row in cursor.fetchall()]


def get_consultation(id):

    cursor.execute("""
        SELECT *
        FROM consultations
        WHERE id=?
    """,(id,))

    row=cursor.fetchone()

    if row:
        return dict(row)

    return None