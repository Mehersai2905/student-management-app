from flask import Flask, render_template, request, redirect, url_for
from db import get_db
from mysql.connector import IntegrityError

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

# ===== ADD STUDENT =====
@app.route('/add', methods=['GET', 'POST'])
def add_student():
    error = None  # Initialize error message
    if request.method == 'POST':
        name = request.form['name']
        roll = request.form['roll']
        branch = request.form['branch']
        year = request.form['year']

        db = get_db()
        cursor = db.cursor()
        try:
            cursor.execute(
                "INSERT INTO students (name, roll, branch, year) VALUES (%s, %s, %s, %s)",
                (name, roll, branch, year)
            )
            db.commit()
            return redirect(url_for('view_students'))
        except IntegrityError:
            db.rollback()  # Undo failed insert
            error = "❌ This roll number already exists! Please use a different one."

    return render_template('add_student.html', error=error)

# ===== VIEW STUDENTS =====
@app.route('/view')
def view_students():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM students ORDER BY id DESC")
    students = cursor.fetchall()
    return render_template('view_students.html', students=students)

# ===== EDIT STUDENT =====
@app.route('/edit/<int:id>', methods=['GET', 'POST'])
def edit_student(id):
    db = get_db()
    cursor = db.cursor()
    error = None

    if request.method == 'POST':
        name = request.form['name']
        roll = request.form['roll']
        branch = request.form['branch']
        year = request.form['year']

        try:
            cursor.execute("""
                UPDATE students
                SET name=%s, roll=%s, branch=%s, year=%s
                WHERE id=%s
            """, (name, roll, branch, year, id))
            db.commit()
            return redirect(url_for('view_students'))
        except IntegrityError:
            db.rollback()
            error = "❌ This roll number already exists! Please use a different one."

    cursor.execute("SELECT * FROM students WHERE id = %s", (id,))
    student = cursor.fetchone()
    return render_template('edit_student.html', student=student, error=error)

# ===== DELETE STUDENT =====
@app.route('/delete/<int:id>')
def delete_student(id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("DELETE FROM students WHERE id = %s", (id,))
    db.commit()
    return redirect(url_for('view_students'))

if __name__ == '__main__':
    app.run(debug=True)
