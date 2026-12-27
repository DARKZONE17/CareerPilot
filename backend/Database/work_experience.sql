CREATE TABLE IF NOT EXISTS work_experience (
    ID UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company varchar(255),
    current_job_profile varchar(255),
    experience NUMERIC(4,1),
    responsibilities TEXT,
    projects_worked JSONB
    insert_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


select * from work_experience