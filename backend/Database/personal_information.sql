CREATE TABLE Personal_information (
    ID UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100),
    phone_number VARCHAR(20),
    email VARCHAR(255),
    location VARCHAR(255),
    Educations TEXT,
    Insert_Time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



select * from personal_information

drop table personal_information

