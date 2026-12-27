
import sys
from pathlib import Path
import time

# Add backend directory to Python path
sys.path.insert(
    0,
    str(Path(__file__).resolve().parents[1])
)
import requests
from bs4 import BeautifulSoup

from Database.database_connector import get_connection

connection = get_connection()
cursor = connection.cursor()

def log(message):
    print(
        f"[{time.strftime('%H:%M:%S')}] {message}",
        flush=True
    )

def scrap_info(title:str, company:str,url:str) -> dict:
    qualification_data = {}
    skills_data = {}

    try:
        log(f"Starting Hunt for {title} : {company}")
        response = requests.get(url)

        requirements_list = []
        skill_list = []

        soup = BeautifulSoup(response.text, "html.parser")

        minimum_qualification = soup.find_all("section", class_ = "section")
        for section in minimum_qualification:
            header = section.find_next("h2")

            if header.text == 'Minimum qualifications':
                content = header.find_next("div", class_ = 'content')

                for requirements in content.ul:
                    requirements_content = requirements.text
                    requirements_list.append(requirements_content)

            if header.text == 'Skills required':
                content = header.find_next("div", class_ = 'content')

                for skill in content.ul:
                    skill_content = skill.text
                    skill_list.append(skill_content)

        qualification_data[url] = {
            "Minimum qualifications": requirements_list
        }

        skills_data[url] = {
            "Skills Required" : skill_list
        }

        query = """
        UPDATE Jobs_Info
        SET minimum_qualification = %s , skill = %s
        WHERE url = %s
        """
        requirements_text = ", ".join(requirements_list)
        skill_text =  ", ".join(skill_list)

        cursor.execute(
            query,
            (requirements_text,skill_text, url)
            )

        connection.commit()

    except Exception as e:
        print(e)


    return qualification_data


query = """
SELECT title ,company, url FROM Jobs_Info
"""

cursor.execute(query=query)

rows = cursor.fetchall()
return_job_data = []
for row in rows:
    dict = scrap_info(title=row[0], company=row[1],url=row[2])
    return_job_data.append(dict)

cursor.close()
connection.close()